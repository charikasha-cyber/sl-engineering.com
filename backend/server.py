from fastapi import FastAPI, APIRouter, HTTPException, Request, Depends, Response
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone, timedelta
import bcrypt
import jwt
import httpx

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# JWT Configuration
JWT_SECRET = os.environ.get('JWT_SECRET', 'marine-directory-secret-key-2024')
JWT_ALGORITHM = "HS256"
JWT_EXPIRATION_HOURS = 24 * 7  # 7 days

# Create the main app
app = FastAPI(title="MarineTrade Pro API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ============= MODELS =============

class UserBase(BaseModel):
    email: EmailStr
    name: str
    role: str = "buyer"  # buyer, supplier, admin

class UserCreate(BaseModel):
    email: EmailStr
    password: str
    name: str
    role: str = "buyer"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    user_id: str
    email: str
    name: str
    role: str
    picture: Optional[str] = None
    company_id: Optional[str] = None
    created_at: datetime

class CompanyCreate(BaseModel):
    name: str
    logo: Optional[str] = None
    country: str
    city: str
    category_ids: List[str] = []
    products: List[str] = []
    brands: List[str] = []
    website: Optional[str] = None
    contact_person: str
    contact_email: EmailStr
    phone: str
    description: Optional[str] = None
    company_type: str = "supplier"  # manufacturer, stockist, supplier, distributor

class CompanyResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    company_id: str
    name: str
    logo: Optional[str] = None
    country: str
    city: str
    category_ids: List[str] = []
    products: List[str] = []
    brands: List[str] = []
    website: Optional[str] = None
    contact_person: str
    contact_email: str
    phone: str
    description: Optional[str] = None
    company_type: str
    owner_id: str
    is_verified: bool = False
    subscription_plan: str = "free"
    is_featured: bool = False
    created_at: datetime
    views: int = 0

class CategoryCreate(BaseModel):
    name: str
    parent_id: Optional[str] = None
    description: Optional[str] = None
    icon: Optional[str] = None

class CategoryResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    category_id: str
    name: str
    parent_id: Optional[str] = None
    description: Optional[str] = None
    icon: Optional[str] = None
    slug: str
    created_at: datetime

class RFQCreate(BaseModel):
    product_name: str
    brand: Optional[str] = None
    part_number: Optional[str] = None
    quantity: int
    location: str
    delivery_timeline: Optional[str] = None
    description: Optional[str] = None
    category_id: Optional[str] = None

class RFQResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    rfq_id: str
    product_name: str
    brand: Optional[str] = None
    part_number: Optional[str] = None
    quantity: int
    location: str
    delivery_timeline: Optional[str] = None
    description: Optional[str] = None
    category_id: Optional[str] = None
    buyer_id: str
    buyer_name: str
    buyer_email: str
    status: str = "open"
    created_at: datetime
    responses_count: int = 0

class RFQResponseCreate(BaseModel):
    rfq_id: str
    message: str
    price: Optional[float] = None
    delivery_time: Optional[str] = None

class RFQResponseItem(BaseModel):
    model_config = ConfigDict(extra="ignore")
    response_id: str
    rfq_id: str
    supplier_id: str
    company_id: str
    company_name: str
    message: str
    price: Optional[float] = None
    delivery_time: Optional[str] = None
    status: str = "pending"
    created_at: datetime

class NotificationResponse(BaseModel):
    model_config = ConfigDict(extra="ignore")
    notification_id: str
    user_id: str
    title: str
    message: str
    type: str
    is_read: bool = False
    link: Optional[str] = None
    created_at: datetime

class SubscriptionPlan(BaseModel):
    plan_id: str
    name: str
    price: float
    currency: str = "USD"
    features: List[str]
    duration_months: int = 1

# ============= AUTH HELPERS =============

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt()).decode('utf-8')

def verify_password(password: str, hashed: str) -> bool:
    return bcrypt.checkpw(password.encode('utf-8'), hashed.encode('utf-8'))

def create_jwt_token(user_id: str, email: str, role: str) -> str:
    payload = {
        "user_id": user_id,
        "email": email,
        "role": role,
        "exp": datetime.now(timezone.utc) + timedelta(hours=JWT_EXPIRATION_HOURS)
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)

def decode_jwt_token(token: str) -> dict:
    try:
        return jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")

async def get_current_user(request: Request) -> dict:
    # Check cookie first
    session_token = request.cookies.get("session_token")
    if session_token:
        session = await db.user_sessions.find_one(
            {"session_token": session_token},
            {"_id": 0}
        )
        if session:
            expires_at = session["expires_at"]
            if isinstance(expires_at, str):
                expires_at = datetime.fromisoformat(expires_at)
            if expires_at.tzinfo is None:
                expires_at = expires_at.replace(tzinfo=timezone.utc)
            if expires_at > datetime.now(timezone.utc):
                user = await db.users.find_one(
                    {"user_id": session["user_id"]},
                    {"_id": 0}
                )
                if user:
                    return user
    
    # Check Authorization header
    auth_header = request.headers.get("Authorization")
    if auth_header and auth_header.startswith("Bearer "):
        token = auth_header.split(" ")[1]
        # Check if it's a session token
        session = await db.user_sessions.find_one(
            {"session_token": token},
            {"_id": 0}
        )
        if session:
            expires_at = session["expires_at"]
            if isinstance(expires_at, str):
                expires_at = datetime.fromisoformat(expires_at)
            if expires_at.tzinfo is None:
                expires_at = expires_at.replace(tzinfo=timezone.utc)
            if expires_at > datetime.now(timezone.utc):
                user = await db.users.find_one(
                    {"user_id": session["user_id"]},
                    {"_id": 0}
                )
                if user:
                    return user
        
        # Try JWT token
        try:
            payload = decode_jwt_token(token)
            user = await db.users.find_one(
                {"user_id": payload["user_id"]},
                {"_id": 0}
            )
            if user:
                return user
        except:
            pass
    
    raise HTTPException(status_code=401, detail="Not authenticated")

async def get_optional_user(request: Request) -> Optional[dict]:
    try:
        return await get_current_user(request)
    except:
        return None

async def require_admin(request: Request) -> dict:
    user = await get_current_user(request)
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return user

async def require_supplier(request: Request) -> dict:
    user = await get_current_user(request)
    if user.get("role") not in ["supplier", "admin"]:
        raise HTTPException(status_code=403, detail="Supplier access required")
    return user

# ============= AUTH ROUTES =============

@api_router.post("/auth/register")
async def register(data: UserCreate):
    existing = await db.users.find_one({"email": data.email}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user_id = f"user_{uuid.uuid4().hex[:12]}"
    user_doc = {
        "user_id": user_id,
        "email": data.email,
        "name": data.name,
        "password_hash": hash_password(data.password),
        "role": data.role,
        "picture": None,
        "company_id": None,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.users.insert_one(user_doc)
    
    token = create_jwt_token(user_id, data.email, data.role)
    
    return {
        "token": token,
        "user": {
            "user_id": user_id,
            "email": data.email,
            "name": data.name,
            "role": data.role,
            "picture": None,
            "company_id": None
        }
    }

@api_router.post("/auth/login")
async def login(data: UserLogin):
    user = await db.users.find_one({"email": data.email}, {"_id": 0})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not verify_password(data.password, user.get("password_hash", "")):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    token = create_jwt_token(user["user_id"], user["email"], user["role"])
    
    return {
        "token": token,
        "user": {
            "user_id": user["user_id"],
            "email": user["email"],
            "name": user["name"],
            "role": user["role"],
            "picture": user.get("picture"),
            "company_id": user.get("company_id")
        }
    }

@api_router.post("/auth/session")
async def process_session(request: Request, response: Response):
    """Process OAuth session_id and create session"""
    body = await request.json()
    session_id = body.get("session_id")
    
    if not session_id:
        raise HTTPException(status_code=400, detail="session_id required")
    
    # Get user data from Emergent Auth
    async with httpx.AsyncClient() as http_client:
        auth_response = await http_client.get(
            "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data",
            headers={"X-Session-ID": session_id}
        )
        if auth_response.status_code != 200:
            raise HTTPException(status_code=401, detail="Invalid session")
        
        auth_data = auth_response.json()
    
    email = auth_data.get("email")
    name = auth_data.get("name")
    picture = auth_data.get("picture")
    session_token = auth_data.get("session_token")
    
    # Check if user exists
    user = await db.users.find_one({"email": email}, {"_id": 0})
    
    if not user:
        # Create new user
        user_id = f"user_{uuid.uuid4().hex[:12]}"
        user = {
            "user_id": user_id,
            "email": email,
            "name": name,
            "picture": picture,
            "role": "buyer",
            "company_id": None,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        await db.users.insert_one(user)
    else:
        user_id = user["user_id"]
        # Update user info
        await db.users.update_one(
            {"user_id": user_id},
            {"$set": {"name": name, "picture": picture}}
        )
    
    # Store session
    expires_at = datetime.now(timezone.utc) + timedelta(days=7)
    await db.user_sessions.insert_one({
        "session_id": f"sess_{uuid.uuid4().hex[:12]}",
        "user_id": user_id,
        "session_token": session_token,
        "expires_at": expires_at.isoformat(),
        "created_at": datetime.now(timezone.utc).isoformat()
    })
    
    # Set cookie
    response.set_cookie(
        key="session_token",
        value=session_token,
        httponly=True,
        secure=True,
        samesite="none",
        path="/",
        max_age=7 * 24 * 60 * 60
    )
    
    return {
        "user_id": user_id,
        "email": email,
        "name": name,
        "role": user.get("role", "buyer"),
        "picture": picture,
        "company_id": user.get("company_id")
    }

@api_router.get("/auth/me")
async def get_me(request: Request):
    user = await get_current_user(request)
    return {
        "user_id": user["user_id"],
        "email": user["email"],
        "name": user["name"],
        "role": user["role"],
        "picture": user.get("picture"),
        "company_id": user.get("company_id")
    }

@api_router.post("/auth/logout")
async def logout(request: Request, response: Response):
    session_token = request.cookies.get("session_token")
    if session_token:
        await db.user_sessions.delete_many({"session_token": session_token})
    response.delete_cookie("session_token", path="/")
    return {"message": "Logged out successfully"}

# ============= CATEGORIES ROUTES =============

@api_router.get("/categories", response_model=List[CategoryResponse])
async def get_categories():
    categories = await db.categories.find({}, {"_id": 0}).to_list(1000)
    return categories

@api_router.get("/categories/{category_id}")
async def get_category(category_id: str):
    category = await db.categories.find_one({"category_id": category_id}, {"_id": 0})
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")
    return category

@api_router.post("/categories")
async def create_category(data: CategoryCreate, request: Request):
    await require_admin(request)
    
    slug = data.name.lower().replace(" ", "-").replace("&", "and")
    category_id = f"cat_{uuid.uuid4().hex[:12]}"
    
    category_doc = {
        "category_id": category_id,
        "name": data.name,
        "parent_id": data.parent_id,
        "description": data.description,
        "icon": data.icon,
        "slug": slug,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.categories.insert_one(category_doc)
    return category_doc

@api_router.put("/categories/{category_id}")
async def update_category(category_id: str, data: CategoryCreate, request: Request):
    await require_admin(request)
    
    category = await db.categories.find_one({"category_id": category_id})
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")
    
    slug = data.name.lower().replace(" ", "-").replace("&", "and")
    update_data = {
        "name": data.name,
        "parent_id": data.parent_id,
        "description": data.description,
        "icon": data.icon,
        "slug": slug
    }
    await db.categories.update_one({"category_id": category_id}, {"$set": update_data})
    
    updated = await db.categories.find_one({"category_id": category_id}, {"_id": 0})
    return updated

@api_router.delete("/categories/{category_id}")
async def delete_category(category_id: str, request: Request):
    await require_admin(request)
    
    result = await db.categories.delete_one({"category_id": category_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Category not found")
    return {"message": "Category deleted"}

# ============= COMPANIES ROUTES =============

@api_router.get("/companies")
async def get_companies(
    request: Request,
    category: Optional[str] = None,
    country: Optional[str] = None,
    search: Optional[str] = None,
    company_type: Optional[str] = None,
    featured: Optional[bool] = None,
    verified: Optional[bool] = None,
    page: int = 1,
    limit: int = 20
):
    query = {}
    
    if category:
        query["category_ids"] = category
    if country:
        query["country"] = {"$regex": country, "$options": "i"}
    if company_type:
        query["company_type"] = company_type
    if featured:
        query["is_featured"] = True
    if verified:
        query["is_verified"] = True
    if search:
        query["$or"] = [
            {"name": {"$regex": search, "$options": "i"}},
            {"products": {"$regex": search, "$options": "i"}},
            {"brands": {"$regex": search, "$options": "i"}},
            {"description": {"$regex": search, "$options": "i"}}
        ]
    
    skip = (page - 1) * limit
    total = await db.companies.count_documents(query)
    companies = await db.companies.find(query, {"_id": 0}).sort([
        ("is_featured", -1),
        ("subscription_plan", -1),
        ("created_at", -1)
    ]).skip(skip).limit(limit).to_list(limit)
    
    # Hide contact details for non-authenticated users
    user = await get_optional_user(request)
    if not user:
        for company in companies:
            company["contact_email"] = "Login to view"
            company["phone"] = "Login to view"
    
    return {
        "companies": companies,
        "total": total,
        "page": page,
        "pages": (total + limit - 1) // limit
    }

@api_router.get("/companies/featured")
async def get_featured_companies():
    companies = await db.companies.find(
        {"is_featured": True, "is_verified": True},
        {"_id": 0}
    ).limit(6).to_list(6)
    return companies

@api_router.get("/companies/{company_id}")
async def get_company(company_id: str, request: Request):
    company = await db.companies.find_one({"company_id": company_id}, {"_id": 0})
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")
    
    # Increment views
    await db.companies.update_one(
        {"company_id": company_id},
        {"$inc": {"views": 1}}
    )
    
    # Hide contact details for non-authenticated users
    user = await get_optional_user(request)
    if not user:
        company["contact_email"] = "Login to view"
        company["phone"] = "Login to view"
    
    return company

@api_router.post("/companies")
async def create_company(data: CompanyCreate, request: Request):
    user = await get_current_user(request)
    
    # Check if user already has a company
    existing = await db.companies.find_one({"owner_id": user["user_id"]}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="You already have a company profile")
    
    company_id = f"comp_{uuid.uuid4().hex[:12]}"
    company_doc = {
        "company_id": company_id,
        "name": data.name,
        "logo": data.logo,
        "country": data.country,
        "city": data.city,
        "category_ids": data.category_ids,
        "products": data.products,
        "brands": data.brands,
        "website": data.website,
        "contact_person": data.contact_person,
        "contact_email": data.contact_email,
        "phone": data.phone,
        "description": data.description,
        "company_type": data.company_type,
        "owner_id": user["user_id"],
        "is_verified": False,
        "subscription_plan": "free",
        "is_featured": False,
        "views": 0,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.companies.insert_one(company_doc)
    
    # Update user with company_id and role
    await db.users.update_one(
        {"user_id": user["user_id"]},
        {"$set": {"company_id": company_id, "role": "supplier"}}
    )
    
    return company_doc

@api_router.put("/companies/{company_id}")
async def update_company(company_id: str, data: CompanyCreate, request: Request):
    user = await get_current_user(request)
    
    company = await db.companies.find_one({"company_id": company_id}, {"_id": 0})
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")
    
    if company["owner_id"] != user["user_id"] and user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    
    update_data = data.model_dump()
    await db.companies.update_one({"company_id": company_id}, {"$set": update_data})
    
    updated = await db.companies.find_one({"company_id": company_id}, {"_id": 0})
    return updated

# ============= RFQ ROUTES =============

@api_router.get("/rfqs")
async def get_rfqs(
    request: Request,
    category: Optional[str] = None,
    status: Optional[str] = None,
    search: Optional[str] = None,
    my_rfqs: Optional[bool] = None,
    page: int = 1,
    limit: int = 20
):
    user = await get_optional_user(request)
    
    query = {}
    if category:
        query["category_id"] = category
    if status:
        query["status"] = status
    if search:
        query["$or"] = [
            {"product_name": {"$regex": search, "$options": "i"}},
            {"brand": {"$regex": search, "$options": "i"}},
            {"part_number": {"$regex": search, "$options": "i"}}
        ]
    if my_rfqs and user:
        query["buyer_id"] = user["user_id"]
    
    skip = (page - 1) * limit
    total = await db.rfqs.count_documents(query)
    rfqs = await db.rfqs.find(query, {"_id": 0}).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
    
    # Hide buyer details for non-authenticated users
    if not user:
        for rfq in rfqs:
            rfq["buyer_email"] = "Login to view"
    
    return {
        "rfqs": rfqs,
        "total": total,
        "page": page,
        "pages": (total + limit - 1) // limit
    }

@api_router.get("/rfqs/latest")
async def get_latest_rfqs():
    rfqs = await db.rfqs.find(
        {"status": "open"},
        {"_id": 0}
    ).sort("created_at", -1).limit(5).to_list(5)
    return rfqs

@api_router.get("/rfqs/{rfq_id}")
async def get_rfq(rfq_id: str, request: Request):
    rfq = await db.rfqs.find_one({"rfq_id": rfq_id}, {"_id": 0})
    if not rfq:
        raise HTTPException(status_code=404, detail="RFQ not found")
    
    user = await get_optional_user(request)
    if not user:
        rfq["buyer_email"] = "Login to view"
    
    return rfq

@api_router.post("/rfqs")
async def create_rfq(data: RFQCreate, request: Request):
    user = await get_current_user(request)
    
    rfq_id = f"rfq_{uuid.uuid4().hex[:12]}"
    rfq_doc = {
        "rfq_id": rfq_id,
        "product_name": data.product_name,
        "brand": data.brand,
        "part_number": data.part_number,
        "quantity": data.quantity,
        "location": data.location,
        "delivery_timeline": data.delivery_timeline,
        "description": data.description,
        "category_id": data.category_id,
        "buyer_id": user["user_id"],
        "buyer_name": user["name"],
        "buyer_email": user["email"],
        "status": "open",
        "responses_count": 0,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.rfqs.insert_one(rfq_doc)
    
    # Create notifications for suppliers in the category
    if data.category_id:
        suppliers = await db.companies.find(
            {"category_ids": data.category_id, "is_verified": True},
            {"_id": 0, "owner_id": 1, "name": 1}
        ).to_list(1000)
        
        for supplier in suppliers:
            notification_doc = {
                "notification_id": f"notif_{uuid.uuid4().hex[:12]}",
                "user_id": supplier["owner_id"],
                "title": "New RFQ Alert",
                "message": f"New RFQ for {data.product_name} in your category",
                "type": "rfq_alert",
                "is_read": False,
                "link": f"/rfqs/{rfq_id}",
                "created_at": datetime.now(timezone.utc).isoformat()
            }
            await db.notifications.insert_one(notification_doc)
    
    return rfq_doc

@api_router.put("/rfqs/{rfq_id}")
async def update_rfq(rfq_id: str, data: RFQCreate, request: Request):
    user = await get_current_user(request)
    
    rfq = await db.rfqs.find_one({"rfq_id": rfq_id}, {"_id": 0})
    if not rfq:
        raise HTTPException(status_code=404, detail="RFQ not found")
    
    if rfq["buyer_id"] != user["user_id"] and user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    
    update_data = data.model_dump()
    await db.rfqs.update_one({"rfq_id": rfq_id}, {"$set": update_data})
    
    updated = await db.rfqs.find_one({"rfq_id": rfq_id}, {"_id": 0})
    return updated

@api_router.put("/rfqs/{rfq_id}/status")
async def update_rfq_status(rfq_id: str, request: Request):
    body = await request.json()
    status = body.get("status")
    
    user = await get_current_user(request)
    
    rfq = await db.rfqs.find_one({"rfq_id": rfq_id}, {"_id": 0})
    if not rfq:
        raise HTTPException(status_code=404, detail="RFQ not found")
    
    if rfq["buyer_id"] != user["user_id"] and user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    
    await db.rfqs.update_one({"rfq_id": rfq_id}, {"$set": {"status": status}})
    return {"message": "Status updated"}

@api_router.delete("/rfqs/{rfq_id}")
async def delete_rfq(rfq_id: str, request: Request):
    user = await get_current_user(request)
    
    rfq = await db.rfqs.find_one({"rfq_id": rfq_id}, {"_id": 0})
    if not rfq:
        raise HTTPException(status_code=404, detail="RFQ not found")
    
    if rfq["buyer_id"] != user["user_id"] and user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Not authorized")
    
    await db.rfqs.delete_one({"rfq_id": rfq_id})
    return {"message": "RFQ deleted"}

# ============= RFQ RESPONSES =============

@api_router.get("/rfqs/{rfq_id}/responses")
async def get_rfq_responses(rfq_id: str, request: Request):
    user = await get_current_user(request)
    
    rfq = await db.rfqs.find_one({"rfq_id": rfq_id}, {"_id": 0})
    if not rfq:
        raise HTTPException(status_code=404, detail="RFQ not found")
    
    responses = await db.rfq_responses.find(
        {"rfq_id": rfq_id},
        {"_id": 0}
    ).sort("created_at", -1).to_list(1000)
    
    return responses

@api_router.post("/rfqs/{rfq_id}/responses")
async def create_rfq_response(rfq_id: str, data: RFQResponseCreate, request: Request):
    user = await require_supplier(request)
    
    rfq = await db.rfqs.find_one({"rfq_id": rfq_id}, {"_id": 0})
    if not rfq:
        raise HTTPException(status_code=404, detail="RFQ not found")
    
    company = await db.companies.find_one({"owner_id": user["user_id"]}, {"_id": 0})
    if not company:
        raise HTTPException(status_code=400, detail="You need a company profile to respond")
    
    response_id = f"resp_{uuid.uuid4().hex[:12]}"
    response_doc = {
        "response_id": response_id,
        "rfq_id": rfq_id,
        "supplier_id": user["user_id"],
        "company_id": company["company_id"],
        "company_name": company["name"],
        "message": data.message,
        "price": data.price,
        "delivery_time": data.delivery_time,
        "status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.rfq_responses.insert_one(response_doc)
    
    # Update response count
    await db.rfqs.update_one(
        {"rfq_id": rfq_id},
        {"$inc": {"responses_count": 1}}
    )
    
    # Notify buyer
    notification_doc = {
        "notification_id": f"notif_{uuid.uuid4().hex[:12]}",
        "user_id": rfq["buyer_id"],
        "title": "New Quote Received",
        "message": f"{company['name']} responded to your RFQ",
        "type": "rfq_response",
        "is_read": False,
        "link": f"/rfqs/{rfq_id}",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.notifications.insert_one(notification_doc)
    
    return response_doc

# ============= NOTIFICATIONS =============

@api_router.get("/notifications")
async def get_notifications(request: Request):
    user = await get_current_user(request)
    
    notifications = await db.notifications.find(
        {"user_id": user["user_id"]},
        {"_id": 0}
    ).sort("created_at", -1).limit(50).to_list(50)
    
    unread_count = await db.notifications.count_documents({
        "user_id": user["user_id"],
        "is_read": False
    })
    
    return {
        "notifications": notifications,
        "unread_count": unread_count
    }

@api_router.put("/notifications/{notification_id}/read")
async def mark_notification_read(notification_id: str, request: Request):
    user = await get_current_user(request)
    
    await db.notifications.update_one(
        {"notification_id": notification_id, "user_id": user["user_id"]},
        {"$set": {"is_read": True}}
    )
    return {"message": "Marked as read"}

@api_router.put("/notifications/read-all")
async def mark_all_notifications_read(request: Request):
    user = await get_current_user(request)
    
    await db.notifications.update_many(
        {"user_id": user["user_id"]},
        {"$set": {"is_read": True}}
    )
    return {"message": "All marked as read"}

# ============= SUBSCRIPTIONS =============

SUBSCRIPTION_PLANS = {
    "free": {
        "plan_id": "free",
        "name": "Free",
        "price": 0.00,
        "currency": "USD",
        "features": [
            "Basic company listing",
            "View supplier directory",
            "Limited RFQ access"
        ],
        "duration_months": 0
    },
    "premium": {
        "plan_id": "premium",
        "name": "Premium",
        "price": 49.00,
        "currency": "USD",
        "features": [
            "Contact details access",
            "RFQ alerts",
            "Higher search ranking",
            "Priority support"
        ],
        "duration_months": 1
    },
    "enterprise": {
        "plan_id": "enterprise",
        "name": "Enterprise",
        "price": 199.00,
        "currency": "USD",
        "features": [
            "Featured listing",
            "Homepage exposure",
            "Unlimited RFQ access",
            "Advanced analytics",
            "Dedicated support"
        ],
        "duration_months": 1
    }
}

@api_router.get("/subscriptions/plans")
async def get_subscription_plans():
    return list(SUBSCRIPTION_PLANS.values())

@api_router.get("/subscriptions/my")
async def get_my_subscription(request: Request):
    user = await get_current_user(request)
    
    company = await db.companies.find_one({"owner_id": user["user_id"]}, {"_id": 0})
    if not company:
        return {"plan": "free", "company": None}
    
    subscription = await db.subscriptions.find_one(
        {"company_id": company["company_id"], "status": "active"},
        {"_id": 0}
    )
    
    return {
        "plan": company.get("subscription_plan", "free"),
        "company": company,
        "subscription": subscription
    }

# ============= PAYMENT ROUTES (Stripe) =============

@api_router.post("/payments/checkout/stripe")
async def create_stripe_checkout(request: Request):
    from emergentintegrations.payments.stripe.checkout import StripeCheckout, CheckoutSessionRequest
    
    user = await get_current_user(request)
    body = await request.json()
    
    plan_id = body.get("plan_id")
    origin_url = body.get("origin_url")
    
    if plan_id not in SUBSCRIPTION_PLANS or plan_id == "free":
        raise HTTPException(status_code=400, detail="Invalid plan")
    
    plan = SUBSCRIPTION_PLANS[plan_id]
    
    api_key = os.environ.get("STRIPE_API_KEY")
    host_url = str(request.base_url)
    webhook_url = f"{host_url}api/webhook/stripe"
    
    stripe_checkout = StripeCheckout(api_key=api_key, webhook_url=webhook_url)
    
    success_url = f"{origin_url}/payment/success?session_id={{CHECKOUT_SESSION_ID}}"
    cancel_url = f"{origin_url}/pricing"
    
    checkout_request = CheckoutSessionRequest(
        amount=plan["price"],
        currency="usd",
        success_url=success_url,
        cancel_url=cancel_url,
        metadata={
            "user_id": user["user_id"],
            "plan_id": plan_id,
            "payment_gateway": "stripe"
        }
    )
    
    session = await stripe_checkout.create_checkout_session(checkout_request)
    
    # Create payment transaction record
    transaction_id = f"txn_{uuid.uuid4().hex[:12]}"
    await db.payment_transactions.insert_one({
        "transaction_id": transaction_id,
        "user_id": user["user_id"],
        "session_id": session.session_id,
        "amount": plan["price"],
        "currency": "USD",
        "plan_id": plan_id,
        "payment_gateway": "stripe",
        "payment_status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat()
    })
    
    return {"url": session.url, "session_id": session.session_id}

@api_router.get("/payments/status/{session_id}")
async def get_payment_status(session_id: str, request: Request):
    from emergentintegrations.payments.stripe.checkout import StripeCheckout
    
    user = await get_current_user(request)
    
    transaction = await db.payment_transactions.find_one(
        {"session_id": session_id},
        {"_id": 0}
    )
    
    if not transaction:
        raise HTTPException(status_code=404, detail="Transaction not found")
    
    if transaction["user_id"] != user["user_id"]:
        raise HTTPException(status_code=403, detail="Not authorized")
    
    if transaction["payment_status"] == "paid":
        return transaction
    
    api_key = os.environ.get("STRIPE_API_KEY")
    stripe_checkout = StripeCheckout(api_key=api_key, webhook_url="")
    
    status = await stripe_checkout.get_checkout_status(session_id)
    
    if status.payment_status == "paid":
        # Update transaction
        await db.payment_transactions.update_one(
            {"session_id": session_id},
            {"$set": {"payment_status": "paid", "paid_at": datetime.now(timezone.utc).isoformat()}}
        )
        
        # Update company subscription
        company = await db.companies.find_one({"owner_id": user["user_id"]}, {"_id": 0})
        if company:
            plan_id = transaction["plan_id"]
            await db.companies.update_one(
                {"company_id": company["company_id"]},
                {"$set": {
                    "subscription_plan": plan_id,
                    "is_featured": plan_id == "enterprise"
                }}
            )
            
            # Create subscription record
            subscription_id = f"sub_{uuid.uuid4().hex[:12]}"
            await db.subscriptions.insert_one({
                "subscription_id": subscription_id,
                "company_id": company["company_id"],
                "user_id": user["user_id"],
                "plan_id": plan_id,
                "status": "active",
                "start_date": datetime.now(timezone.utc).isoformat(),
                "end_date": (datetime.now(timezone.utc) + timedelta(days=30)).isoformat(),
                "created_at": datetime.now(timezone.utc).isoformat()
            })
    
    return {
        "payment_status": status.payment_status,
        "status": status.status,
        "amount": transaction["amount"],
        "plan_id": transaction["plan_id"]
    }

@api_router.post("/webhook/stripe")
async def stripe_webhook(request: Request):
    from emergentintegrations.payments.stripe.checkout import StripeCheckout
    
    api_key = os.environ.get("STRIPE_API_KEY")
    host_url = str(request.base_url)
    webhook_url = f"{host_url}api/webhook/stripe"
    
    stripe_checkout = StripeCheckout(api_key=api_key, webhook_url=webhook_url)
    
    body = await request.body()
    signature = request.headers.get("Stripe-Signature", "")
    
    try:
        webhook_response = await stripe_checkout.handle_webhook(body, signature)
        
        if webhook_response.payment_status == "paid":
            session_id = webhook_response.session_id
            
            transaction = await db.payment_transactions.find_one(
                {"session_id": session_id},
                {"_id": 0}
            )
            
            if transaction and transaction["payment_status"] != "paid":
                await db.payment_transactions.update_one(
                    {"session_id": session_id},
                    {"$set": {"payment_status": "paid", "paid_at": datetime.now(timezone.utc).isoformat()}}
                )
                
                # Update subscription
                user_id = transaction["user_id"]
                plan_id = transaction["plan_id"]
                
                company = await db.companies.find_one({"owner_id": user_id}, {"_id": 0})
                if company:
                    await db.companies.update_one(
                        {"company_id": company["company_id"]},
                        {"$set": {
                            "subscription_plan": plan_id,
                            "is_featured": plan_id == "enterprise"
                        }}
                    )
        
        return {"status": "processed"}
    except Exception as e:
        logger.error(f"Webhook error: {e}")
        return {"status": "error"}

# ============= ADMIN ROUTES =============

@api_router.get("/admin/stats")
async def get_admin_stats(request: Request):
    await require_admin(request)
    
    total_users = await db.users.count_documents({})
    total_companies = await db.companies.count_documents({})
    verified_companies = await db.companies.count_documents({"is_verified": True})
    total_rfqs = await db.rfqs.count_documents({})
    open_rfqs = await db.rfqs.count_documents({"status": "open"})
    total_categories = await db.categories.count_documents({})
    
    return {
        "total_users": total_users,
        "total_companies": total_companies,
        "verified_companies": verified_companies,
        "total_rfqs": total_rfqs,
        "open_rfqs": open_rfqs,
        "total_categories": total_categories
    }

@api_router.get("/admin/users")
async def get_admin_users(request: Request, page: int = 1, limit: int = 20):
    await require_admin(request)
    
    skip = (page - 1) * limit
    total = await db.users.count_documents({})
    users = await db.users.find({}, {"_id": 0, "password_hash": 0}).skip(skip).limit(limit).to_list(limit)
    
    return {
        "users": users,
        "total": total,
        "page": page,
        "pages": (total + limit - 1) // limit
    }

@api_router.post("/admin/users")
async def admin_create_user(request: Request):
    await require_admin(request)
    body = await request.json()
    
    existing = await db.users.find_one({"email": body["email"]}, {"_id": 0})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    user_id = f"user_{uuid.uuid4().hex[:12]}"
    user_doc = {
        "user_id": user_id,
        "email": body["email"],
        "name": body["name"],
        "password_hash": hash_password(body["password"]),
        "role": body.get("role", "buyer"),
        "picture": None,
        "company_id": None,
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.users.insert_one(user_doc)
    
    return {"user_id": user_id, "email": body["email"], "name": body["name"], "role": body.get("role", "buyer")}

@api_router.put("/admin/users/{user_id}")
async def admin_update_user(user_id: str, request: Request):
    await require_admin(request)
    body = await request.json()
    
    user = await db.users.find_one({"user_id": user_id})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    update_data = {}
    if "name" in body:
        update_data["name"] = body["name"]
    if "role" in body:
        update_data["role"] = body["role"]
    if "password" in body and body["password"]:
        update_data["password_hash"] = hash_password(body["password"])
    
    await db.users.update_one({"user_id": user_id}, {"$set": update_data})
    
    updated = await db.users.find_one({"user_id": user_id}, {"_id": 0, "password_hash": 0})
    return updated

@api_router.delete("/admin/users/{user_id}")
async def admin_delete_user(user_id: str, request: Request):
    await require_admin(request)
    
    result = await db.users.delete_one({"user_id": user_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="User not found")
    
    return {"message": "User deleted"}

@api_router.get("/admin/companies")
async def get_admin_companies(request: Request, page: int = 1, limit: int = 20):
    await require_admin(request)
    
    skip = (page - 1) * limit
    total = await db.companies.count_documents({})
    companies = await db.companies.find({}, {"_id": 0}).skip(skip).limit(limit).to_list(limit)
    
    return {
        "companies": companies,
        "total": total,
        "page": page,
        "pages": (total + limit - 1) // limit
    }

@api_router.put("/admin/companies/{company_id}/verify")
async def admin_verify_company(company_id: str, request: Request):
    await require_admin(request)
    
    company = await db.companies.find_one({"company_id": company_id})
    if not company:
        raise HTTPException(status_code=404, detail="Company not found")
    
    await db.companies.update_one(
        {"company_id": company_id},
        {"$set": {"is_verified": True}}
    )
    
    # Notify company owner
    notification_doc = {
        "notification_id": f"notif_{uuid.uuid4().hex[:12]}",
        "user_id": company["owner_id"],
        "title": "Company Verified",
        "message": "Your company has been verified and is now visible in the directory",
        "type": "system",
        "is_read": False,
        "link": "/supplier/dashboard",
        "created_at": datetime.now(timezone.utc).isoformat()
    }
    await db.notifications.insert_one(notification_doc)
    
    return {"message": "Company verified"}

@api_router.put("/admin/companies/{company_id}/feature")
async def admin_feature_company(company_id: str, request: Request):
    await require_admin(request)
    body = await request.json()
    
    await db.companies.update_one(
        {"company_id": company_id},
        {"$set": {"is_featured": body.get("featured", True)}}
    )
    
    return {"message": "Company feature status updated"}

@api_router.get("/admin/rfqs")
async def get_admin_rfqs(request: Request, page: int = 1, limit: int = 20):
    await require_admin(request)
    
    skip = (page - 1) * limit
    total = await db.rfqs.count_documents({})
    rfqs = await db.rfqs.find({}, {"_id": 0}).sort("created_at", -1).skip(skip).limit(limit).to_list(limit)
    
    return {
        "rfqs": rfqs,
        "total": total,
        "page": page,
        "pages": (total + limit - 1) // limit
    }

# ============= SEARCH =============

@api_router.get("/search")
async def global_search(
    request: Request,
    q: str,
    type: Optional[str] = None,
    page: int = 1,
    limit: int = 20
):
    results = {
        "companies": [],
        "categories": [],
        "rfqs": []
    }
    
    if not type or type == "companies":
        companies = await db.companies.find(
            {"$or": [
                {"name": {"$regex": q, "$options": "i"}},
                {"products": {"$regex": q, "$options": "i"}},
                {"brands": {"$regex": q, "$options": "i"}}
            ]},
            {"_id": 0}
        ).limit(limit).to_list(limit)
        results["companies"] = companies
    
    if not type or type == "categories":
        categories = await db.categories.find(
            {"name": {"$regex": q, "$options": "i"}},
            {"_id": 0}
        ).limit(limit).to_list(limit)
        results["categories"] = categories
    
    if not type or type == "rfqs":
        rfqs = await db.rfqs.find(
            {"$or": [
                {"product_name": {"$regex": q, "$options": "i"}},
                {"brand": {"$regex": q, "$options": "i"}}
            ]},
            {"_id": 0}
        ).limit(limit).to_list(limit)
        results["rfqs"] = rfqs
    
    return results

# ============= COUNTRIES =============

COUNTRIES = [
    "Singapore", "Germany", "Netherlands", "China", "Japan", "South Korea",
    "United States", "United Kingdom", "Norway", "Denmark", "Greece",
    "India", "UAE", "Turkey", "Italy", "Spain", "Poland", "Belgium",
    "France", "Sweden", "Finland", "Indonesia", "Malaysia", "Philippines",
    "Vietnam", "Thailand", "Australia", "Brazil", "Canada", "Mexico"
]

@api_router.get("/countries")
async def get_countries():
    return COUNTRIES

# ============= ROOT =============

@api_router.get("/")
async def root():
    return {"message": "MarineTrade Pro API", "version": "1.0.0"}

@api_router.get("/health")
async def health():
    return {"status": "healthy"}

# Include the router
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
