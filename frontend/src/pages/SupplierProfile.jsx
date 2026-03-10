import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import axios from "axios";
import { API, useAuth } from "../App";
import { toast } from "sonner";
import {
  Building2,
  MapPin,
  Globe,
  Mail,
  Phone,
  User,
  ShieldCheck,
  ExternalLink,
  ArrowLeft,
  Eye,
  FileText
} from "lucide-react";

const SupplierProfile = () => {
  const { companyId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [company, setCompany] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompany();
    fetchCategories();
  }, [companyId]);

  const fetchCompany = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/companies/${companyId}`, {
        withCredentials: true,
        headers: localStorage.getItem("token") 
          ? { Authorization: `Bearer ${localStorage.getItem("token")}` }
          : {}
      });
      setCompany(response.data);
    } catch (error) {
      console.error("Error fetching company:", error);
      toast.error("Company not found");
      navigate("/suppliers");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}/categories`);
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find(c => c.category_id === categoryId);
    return category ? category.name : categoryId;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="bg-muted h-48 w-full mb-6"></div>
            <div className="bg-muted h-8 w-1/2 mb-4"></div>
            <div className="bg-muted h-4 w-1/3"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!company) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button 
            variant="ghost" 
            className="text-primary-foreground mb-4"
            onClick={() => navigate(-1)}
            data-testid="back-btn"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Directory
          </Button>
          
          <div className="flex flex-col md:flex-row items-start gap-6">
            {/* Company Logo */}
            <div className="bg-white p-4 rounded-sm flex-shrink-0">
              {company.logo ? (
                <img src={company.logo} alt={company.name} className="h-24 w-24 object-contain" />
              ) : (
                <Building2 className="h-24 w-24 text-primary" />
              )}
            </div>

            {/* Company Info */}
            <div className="flex-1">
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="font-heading text-3xl md:text-4xl font-bold tracking-tight uppercase text-primary-foreground">
                  {company.name}
                </h1>
                {company.is_verified && (
                  <Badge className="bg-accent text-white border-0">
                    <ShieldCheck className="h-3 w-3 mr-1" /> Verified
                  </Badge>
                )}
                {company.is_featured && (
                  <Badge className="bg-white text-primary">Featured</Badge>
                )}
              </div>
              
              <div className="flex flex-wrap items-center gap-4 mt-3 text-primary-foreground/80">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {company.city}, {company.country}
                </span>
                <Badge variant="outline" className="text-primary-foreground border-primary-foreground/30 uppercase">
                  {company.company_type}
                </Badge>
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {company.views || 0} views
                </span>
              </div>

              {company.website && (
                <a 
                  href={company.website.startsWith('http') ? company.website : `https://${company.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent mt-3 hover:underline"
                >
                  <Globe className="h-4 w-4" />
                  {company.website}
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="about" className="w-full">
              <TabsList className="w-full justify-start border-b rounded-none bg-transparent p-0">
                <TabsTrigger 
                  value="about" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent"
                  data-testid="tab-about"
                >
                  About
                </TabsTrigger>
                <TabsTrigger 
                  value="products" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent"
                  data-testid="tab-products"
                >
                  Products
                </TabsTrigger>
                <TabsTrigger 
                  value="brands" 
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-accent data-[state=active]:bg-transparent"
                  data-testid="tab-brands"
                >
                  Brands
                </TabsTrigger>
              </TabsList>

              <TabsContent value="about" className="mt-6">
                <div className="bg-card border border-border p-6">
                  <h3 className="font-heading text-xl font-semibold uppercase tracking-tight mb-4">
                    Company Description
                  </h3>
                  <p className="text-foreground/80 whitespace-pre-line">
                    {company.description || "No description provided."}
                  </p>
                </div>

                {/* Categories */}
                {company.category_ids && company.category_ids.length > 0 && (
                  <div className="bg-card border border-border p-6 mt-4">
                    <h3 className="font-heading text-xl font-semibold uppercase tracking-tight mb-4">
                      Industry Categories
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {company.category_ids.map((catId) => (
                        <Link key={catId} to={`/categories/${catId}`}>
                          <Badge variant="secondary" className="text-sm">
                            {getCategoryName(catId)}
                          </Badge>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="products" className="mt-6">
                <div className="bg-card border border-border p-6">
                  <h3 className="font-heading text-xl font-semibold uppercase tracking-tight mb-4">
                    Products Offered
                  </h3>
                  {company.products && company.products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {company.products.map((product, idx) => (
                        <div 
                          key={idx}
                          className="flex items-center gap-2 p-3 bg-muted/50 border border-border"
                        >
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span>{product}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No products listed.</p>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="brands" className="mt-6">
                <div className="bg-card border border-border p-6">
                  <h3 className="font-heading text-xl font-semibold uppercase tracking-tight mb-4">
                    Supported Brands
                  </h3>
                  {company.brands && company.brands.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {company.brands.map((brand, idx) => (
                        <Badge key={idx} variant="outline" className="text-sm py-2 px-4">
                          {brand}
                        </Badge>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No brands listed.</p>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar - Contact Info */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border p-6 sticky top-24">
              <h3 className="font-heading text-xl font-semibold uppercase tracking-tight mb-6">
                Contact Information
              </h3>

              {isAuthenticated ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <User className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Contact Person</p>
                      <p className="font-medium">{company.contact_person}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <a href={`mailto:${company.contact_email}`} className="font-medium text-accent hover:underline">
                        {company.contact_email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <a href={`tel:${company.phone}`} className="font-medium">
                        {company.phone}
                      </a>
                    </div>
                  </div>

                  <div className="border-t pt-4 mt-4">
                    <Button 
                      className="w-full bg-accent text-white hover:bg-accent/90 font-bold uppercase tracking-wider"
                      onClick={() => navigate('/create-rfq')}
                      data-testid="send-rfq-btn"
                    >
                      Send RFQ
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="bg-muted/50 p-6 rounded-sm mb-4">
                    <p className="text-muted-foreground mb-4">
                      Login to view contact details and send RFQs
                    </p>
                    <Button 
                      className="w-full bg-accent text-white hover:bg-accent/90 font-bold uppercase tracking-wider"
                      onClick={() => navigate('/login')}
                      data-testid="login-to-view-btn"
                    >
                      Login to View
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Don't have an account?{" "}
                    <Link to="/register" className="text-accent hover:underline">
                      Register here
                    </Link>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupplierProfile;
