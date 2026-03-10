import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import axios from "axios";
import { API } from "../App";
import { 
  Search, 
  Anchor, 
  Ship, 
  Container, 
  Wrench, 
  Globe, 
  MapPin,
  ArrowRight,
  Building2,
  FileText,
  ShieldCheck,
  Clock
} from "lucide-react";

const HomePage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [categories, setCategories] = useState([]);
  const [featuredSuppliers, setFeaturedSuppliers] = useState([]);
  const [latestRfqs, setLatestRfqs] = useState([]);
  const [stats, setStats] = useState({
    suppliers: 0,
    categories: 0,
    rfqs: 0,
    countries: 30
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [categoriesRes, suppliersRes, rfqsRes] = await Promise.all([
        axios.get(`${API}/categories`),
        axios.get(`${API}/companies/featured`),
        axios.get(`${API}/rfqs/latest`)
      ]);
      
      setCategories(categoriesRes.data.slice(0, 8));
      setFeaturedSuppliers(suppliersRes.data);
      setLatestRfqs(rfqsRes.data);
      
      // Fetch stats
      const companiesRes = await axios.get(`${API}/companies?limit=1`);
      const rfqsTotal = await axios.get(`${API}/rfqs?limit=1`);
      
      setStats({
        suppliers: companiesRes.data.total || 0,
        categories: categoriesRes.data.length,
        rfqs: rfqsTotal.data.total || 0,
        countries: 30
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const categoryIcons = {
    "Marine Compressor": Wrench,
    "Marine Engine": Ship,
    "Marine Pumps": Container,
    "Marine Electrical": Globe,
    "Deck Machinery": Anchor,
    "Ship Spare Parts": Wrench
  };

  const getCategoryIcon = (name) => {
    for (const key of Object.keys(categoryIcons)) {
      if (name.toLowerCase().includes(key.toLowerCase())) {
        return categoryIcons[key];
      }
    }
    return Wrench;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section - Bento Grid */}
      <section className="relative bg-primary overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1688786063751-a91b041b7821?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2OTV8MHwxfHNlYXJjaHwxfHxjb250YWluZXIlMjBzaGlwJTIwb2NlYW58ZW58MHx8fHwxNzczMTQ4NDc3fDA&ixlib=rb-4.1.0&q=85"
            alt="Container ship"
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 relative">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Main Hero Content */}
            <div className="md:col-span-8 flex flex-col justify-center">
              <Badge className="w-fit mb-4 bg-accent text-white border-0 uppercase tracking-wider">
                Global Marine Marketplace
              </Badge>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight uppercase text-primary-foreground mb-6">
                Find Marine
                <br />
                <span className="text-accent">Suppliers</span>
                <br />
                Worldwide
              </h1>
              <p className="text-primary-foreground/80 text-lg max-w-xl mb-8">
                Connect with verified manufacturers, stockists, and distributors 
                of marine equipment and ship spare parts across the globe.
              </p>
              
              {/* Search Bar */}
              <form onSubmit={handleSearch} className="flex gap-2 max-w-xl">
                <div className="relative flex-1">
                  <Input
                    type="text"
                    placeholder="Search parts, brands, or suppliers..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-14 pl-12 text-base bg-white text-foreground border-0 rounded-none"
                    data-testid="hero-search-input"
                  />
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                </div>
                <Button 
                  type="submit"
                  className="h-14 px-8 bg-accent text-white hover:bg-accent/90 rounded-none font-bold uppercase tracking-wider"
                  data-testid="hero-search-btn"
                >
                  Search
                </Button>
              </form>
            </div>

            {/* Side Stats Cards */}
            <div className="md:col-span-4 grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 flex flex-col justify-center">
                <span className="font-heading text-4xl font-bold text-accent">{stats.suppliers}+</span>
                <span className="text-primary-foreground/80 text-sm uppercase tracking-wider">Suppliers</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 flex flex-col justify-center">
                <span className="font-heading text-4xl font-bold text-accent">{stats.countries}+</span>
                <span className="text-primary-foreground/80 text-sm uppercase tracking-wider">Countries</span>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 flex flex-col justify-center">
                <span className="font-heading text-4xl font-bold text-accent">{stats.rfqs}+</span>
                <span className="text-primary-foreground/80 text-sm uppercase tracking-wider">Active RFQs</span>
              </div>
              <div className="bg-accent p-6 flex flex-col justify-center cursor-pointer hover:bg-accent/90 transition-colors" onClick={() => navigate('/create-rfq')}>
                <FileText className="h-8 w-8 text-white mb-2" />
                <span className="text-white text-sm uppercase tracking-wider font-bold">Post RFQ</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight uppercase text-foreground">
                Popular Categories
              </h2>
              <p className="text-muted-foreground mt-2">Browse marine equipment by category</p>
            </div>
            <Link to="/categories" className="hidden md:flex items-center gap-2 text-accent font-medium hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.length > 0 ? categories.map((category) => {
              const IconComponent = getCategoryIcon(category.name);
              return (
                <Link
                  key={category.category_id}
                  to={`/categories/${category.category_id}`}
                  className="group bg-card border border-border p-6 hover:border-primary/50 hover:shadow-md transition-all"
                  data-testid={`category-${category.category_id}`}
                >
                  <div className="bg-muted p-3 rounded-sm w-fit mb-4 group-hover:bg-accent/10 transition-colors">
                    <IconComponent className="h-6 w-6 text-primary group-hover:text-accent" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold uppercase tracking-tight">
                    {category.name}
                  </h3>
                  {category.description && (
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                      {category.description}
                    </p>
                  )}
                </Link>
              );
            }) : (
              // Default categories if none exist
              [
                { name: "Marine Compressor Parts", icon: Wrench },
                { name: "Marine Engine Parts", icon: Ship },
                { name: "Pumps & Valves", icon: Container },
                { name: "Electrical Equipment", icon: Globe },
                { name: "Deck Machinery", icon: Anchor },
                { name: "Navigation Equipment", icon: MapPin },
                { name: "Safety Equipment", icon: ShieldCheck },
                { name: "Ship Spare Parts", icon: Wrench }
              ].map((cat, idx) => (
                <Link
                  key={idx}
                  to="/categories"
                  className="group bg-card border border-border p-6 hover:border-primary/50 hover:shadow-md transition-all"
                >
                  <div className="bg-muted p-3 rounded-sm w-fit mb-4 group-hover:bg-accent/10 transition-colors">
                    <cat.icon className="h-6 w-6 text-primary group-hover:text-accent" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold uppercase tracking-tight">
                    {cat.name}
                  </h3>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Featured Suppliers */}
      <section className="py-16 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight uppercase text-foreground">
                Featured Suppliers
              </h2>
              <p className="text-muted-foreground mt-2">Verified and trusted marine equipment suppliers</p>
            </div>
            <Link to="/suppliers" className="hidden md:flex items-center gap-2 text-accent font-medium hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredSuppliers.length > 0 ? featuredSuppliers.map((supplier) => (
              <Link
                key={supplier.company_id}
                to={`/suppliers/${supplier.company_id}`}
                className="bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all"
                data-testid={`supplier-card-${supplier.company_id}`}
              >
                <div className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-sm flex-shrink-0">
                      {supplier.logo ? (
                        <img src={supplier.logo} alt="" className="h-12 w-12 object-contain" />
                      ) : (
                        <Building2 className="h-12 w-12 text-primary" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-heading text-lg font-semibold uppercase tracking-tight truncate">
                          {supplier.name}
                        </h3>
                        {supplier.is_verified && (
                          <ShieldCheck className="h-4 w-4 text-accent flex-shrink-0" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{supplier.city}, {supplier.country}</span>
                      </div>
                      <Badge variant="outline" className="mt-2 text-xs uppercase">
                        {supplier.company_type}
                      </Badge>
                    </div>
                  </div>
                  {supplier.description && (
                    <p className="text-sm text-muted-foreground mt-4 line-clamp-2">
                      {supplier.description}
                    </p>
                  )}
                  {supplier.products && supplier.products.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-3">
                      {supplier.products.slice(0, 3).map((product, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {product}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            )) : (
              <div className="col-span-full text-center py-12">
                <Building2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold">No Featured Suppliers Yet</h3>
                <p className="text-muted-foreground mt-2">Be the first to list your company</p>
                <Button 
                  onClick={() => navigate('/register')} 
                  className="mt-4 bg-accent text-white"
                  data-testid="cta-register-supplier"
                >
                  Register as Supplier
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Latest RFQs */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold tracking-tight uppercase text-foreground">
                Latest RFQs
              </h2>
              <p className="text-muted-foreground mt-2">Recent product requirements from buyers</p>
            </div>
            <Link to="/rfqs" className="hidden md:flex items-center gap-2 text-accent font-medium hover:underline">
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="border border-border divide-y divide-border bg-card">
            {latestRfqs.length > 0 ? latestRfqs.map((rfq) => (
              <Link
                key={rfq.rfq_id}
                to={`/rfqs/${rfq.rfq_id}`}
                className="flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                data-testid={`rfq-${rfq.rfq_id}`}
              >
                <div className="flex-1">
                  <h4 className="font-semibold">{rfq.product_name}</h4>
                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                    {rfq.brand && <span>Brand: {rfq.brand}</span>}
                    <span>Qty: {rfq.quantity}</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" /> {rfq.location}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      {new Date(rfq.created_at).toLocaleDateString()}
                    </div>
                    <Badge variant="outline" className="mt-1">
                      {rfq.responses_count} responses
                    </Badge>
                  </div>
                  <ArrowRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </Link>
            )) : (
              <div className="p-8 text-center">
                <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold">No RFQs Yet</h3>
                <p className="text-muted-foreground mt-2">Be the first to post a requirement</p>
                <Button 
                  onClick={() => navigate('/create-rfq')} 
                  className="mt-4 bg-accent text-white"
                  data-testid="cta-post-rfq"
                >
                  Post RFQ
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold tracking-tight uppercase text-primary-foreground mb-4">
            Ready to Grow Your Business?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Join thousands of marine equipment suppliers and buyers on the world's leading B2B platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={() => navigate('/register')}
              className="h-14 px-8 bg-accent text-white hover:bg-accent/90 font-bold uppercase tracking-wider"
              data-testid="cta-register"
            >
              Register as Supplier
            </Button>
            <Button 
              onClick={() => navigate('/create-rfq')}
              variant="outline"
              className="h-14 px-8 border-2 border-white text-white hover:bg-white hover:text-primary font-bold uppercase tracking-wider"
              data-testid="cta-post-rfq-bottom"
            >
              Post an RFQ
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
