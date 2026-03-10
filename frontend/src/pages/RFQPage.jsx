import { useState, useEffect } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import axios from "axios";
import { API, useAuth } from "../App";
import { 
  Search, 
  MapPin, 
  FileText,
  Clock,
  ArrowRight,
  Filter,
  ChevronLeft,
  ChevronRight,
  Plus
} from "lucide-react";

const RFQPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const [rfqs, setRfqs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [selectedStatus, setSelectedStatus] = useState(searchParams.get("status") || "open");

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchRFQs();
  }, [searchParams]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}/categories`);
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchRFQs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      const searchVal = searchParams.get("search");
      const categoryVal = searchParams.get("category");
      const statusVal = searchParams.get("status") || "open";
      const pageVal = searchParams.get("page") || "1";
      
      if (searchVal) params.append("search", searchVal);
      if (categoryVal) params.append("category", categoryVal);
      if (statusVal) params.append("status", statusVal);
      params.append("page", pageVal);
      params.append("limit", "15");
      
      const response = await axios.get(`${API}/rfqs?${params.toString()}`, {
        withCredentials: true,
        headers: localStorage.getItem("token") 
          ? { Authorization: `Bearer ${localStorage.getItem("token")}` }
          : {}
      });
      setRfqs(response.data.rfqs);
      setPagination({
        total: response.data.total,
        page: response.data.page,
        pages: response.data.pages
      });
    } catch (error) {
      console.error("Error fetching RFQs:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (search) {
      params.set("search", search);
    } else {
      params.delete("search");
    }
    params.set("page", "1");
    setSearchParams(params);
  };

  const handleFilterChange = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value && value !== "all") {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    params.set("page", "1");
    setSearchParams(params);
    
    if (key === "category") setSelectedCategory(value);
    if (key === "status") setSelectedStatus(value);
  };

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", newPage.toString());
    setSearchParams(params);
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find(c => c.category_id === categoryId);
    return category ? category.name : "";
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="font-heading text-3xl md:text-5xl font-bold tracking-tight uppercase text-primary-foreground">
                RFQ Marketplace
              </h1>
              <p className="text-primary-foreground/80 mt-2">
                Browse and respond to buyer requirements
              </p>
            </div>
            <Button 
              onClick={() => navigate('/create-rfq')}
              className="bg-accent text-white hover:bg-accent/90 font-bold uppercase tracking-wider w-fit"
              data-testid="post-rfq-btn"
            >
              <Plus className="h-4 w-4 mr-2" /> Post RFQ
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="bg-card border border-border p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <form onSubmit={handleSearch} className="flex-1 flex gap-2">
              <div className="relative flex-1">
                <Input
                  type="text"
                  placeholder="Search by product name, brand..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                  data-testid="rfq-search-input"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
              <Button type="submit" className="bg-accent text-white" data-testid="rfq-search-btn">
                Search
              </Button>
            </form>

            <div className="flex gap-4">
              <Select value={selectedCategory} onValueChange={(v) => handleFilterChange("category", v)}>
                <SelectTrigger className="w-40" data-testid="rfq-filter-category">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat.category_id} value={cat.category_id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedStatus} onValueChange={(v) => handleFilterChange("status", v)}>
                <SelectTrigger className="w-32" data-testid="rfq-filter-status">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-muted-foreground">
            Showing {rfqs.length} of {pagination.total} RFQs
          </p>
        </div>

        {/* RFQ List */}
        {loading ? (
          <div className="border border-border divide-y divide-border bg-card">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="p-4 animate-pulse">
                <div className="bg-muted h-5 w-3/4 mb-2"></div>
                <div className="bg-muted h-4 w-1/2"></div>
              </div>
            ))}
          </div>
        ) : rfqs.length > 0 ? (
          <>
            <div className="border border-border divide-y divide-border bg-card">
              {rfqs.map((rfq) => (
                <Link
                  key={rfq.rfq_id}
                  to={`/rfqs/${rfq.rfq_id}`}
                  className="flex flex-col md:flex-row md:items-center justify-between p-4 hover:bg-muted/50 transition-colors gap-4"
                  data-testid={`rfq-row-${rfq.rfq_id}`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-semibold text-lg">{rfq.product_name}</h4>
                      <Badge 
                        variant={rfq.status === "open" ? "default" : "secondary"}
                        className={rfq.status === "open" ? "bg-green-500 text-white" : ""}
                      >
                        {rfq.status}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                      {rfq.brand && <span>Brand: <span className="font-medium text-foreground">{rfq.brand}</span></span>}
                      {rfq.part_number && <span>Part #: <span className="font-medium text-foreground">{rfq.part_number}</span></span>}
                      <span>Qty: <span className="font-medium text-foreground">{rfq.quantity}</span></span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" /> {rfq.location}
                      </span>
                    </div>
                    {rfq.category_id && (
                      <Badge variant="outline" className="mt-2 text-xs">
                        {getCategoryName(rfq.category_id)}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        {formatDate(rfq.created_at)}
                      </div>
                      <Badge variant="secondary" className="mt-1">
                        {rfq.responses_count} responses
                      </Badge>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground hidden md:block" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(pagination.page - 1)}
                  disabled={pagination.page === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <span className="text-sm text-muted-foreground px-4">
                  Page {pagination.page} of {pagination.pages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(pagination.page + 1)}
                  disabled={pagination.page === pagination.pages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 bg-card border border-border">
            <FileText className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold">No RFQs Found</h3>
            <p className="text-muted-foreground mt-2 mb-6">
              Be the first to post a requirement
            </p>
            <Button 
              onClick={() => navigate('/create-rfq')} 
              className="bg-accent text-white"
            >
              Post RFQ
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RFQPage;
