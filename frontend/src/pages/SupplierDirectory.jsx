import { useState, useEffect } from "react";
import { Link, useSearchParams, useParams } from "react-router-dom";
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
import { API } from "../App";
import { 
  Search, 
  MapPin, 
  Building2, 
  ShieldCheck,
  Filter,
  X,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const SupplierDirectory = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { categoryId } = useParams();
  const [companies, setCompanies] = useState([]);
  const [categories, setCategories] = useState([]);
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ total: 0, page: 1, pages: 1 });
  
  // Filters
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [selectedCategory, setSelectedCategory] = useState(categoryId || searchParams.get("category") || "");
  const [selectedCountry, setSelectedCountry] = useState(searchParams.get("country") || "");
  const [selectedType, setSelectedType] = useState(searchParams.get("type") || "");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    fetchFilters();
  }, []);

  useEffect(() => {
    fetchCompanies();
  }, [searchParams, categoryId]);

  const fetchFilters = async () => {
    try {
      const [categoriesRes, countriesRes] = await Promise.all([
        axios.get(`${API}/categories`),
        axios.get(`${API}/countries`)
      ]);
      setCategories(categoriesRes.data);
      setCountries(countriesRes.data);
    } catch (error) {
      console.error("Error fetching filters:", error);
    }
  };

  const fetchCompanies = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      const searchVal = searchParams.get("search");
      const categoryVal = categoryId || searchParams.get("category");
      const countryVal = searchParams.get("country");
      const typeVal = searchParams.get("type");
      const pageVal = searchParams.get("page") || "1";
      
      if (searchVal) params.append("search", searchVal);
      if (categoryVal) params.append("category", categoryVal);
      if (countryVal) params.append("country", countryVal);
      if (typeVal) params.append("company_type", typeVal);
      params.append("page", pageVal);
      params.append("limit", "12");
      
      const response = await axios.get(`${API}/companies?${params.toString()}`);
      setCompanies(response.data.companies);
      setPagination({
        total: response.data.total,
        page: response.data.page,
        pages: response.data.pages
      });
    } catch (error) {
      console.error("Error fetching companies:", error);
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
    if (key === "country") setSelectedCountry(value);
    if (key === "type") setSelectedType(value);
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("");
    setSelectedCountry("");
    setSelectedType("");
    setSearchParams({});
  };

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", newPage.toString());
    setSearchParams(params);
  };

  const activeFiltersCount = [
    searchParams.get("search"),
    searchParams.get("category") || categoryId,
    searchParams.get("country"),
    searchParams.get("type")
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl md:text-5xl font-bold tracking-tight uppercase text-primary-foreground">
            Supplier Directory
          </h1>
          <p className="text-primary-foreground/80 mt-2">
            Find verified marine equipment suppliers worldwide
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search & Filters Bar */}
        <div className="bg-card border border-border p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <form onSubmit={handleSearch} className="flex-1 flex gap-2">
              <div className="relative flex-1">
                <Input
                  type="text"
                  placeholder="Search by name, product, or brand..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                  data-testid="directory-search-input"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
              <Button type="submit" className="bg-accent text-white" data-testid="directory-search-btn">
                Search
              </Button>
            </form>

            {/* Filter Toggle - Mobile */}
            <Button 
              variant="outline" 
              className="lg:hidden flex items-center gap-2"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="h-4 w-4" />
              Filters
              {activeFiltersCount > 0 && (
                <Badge className="bg-accent text-white">{activeFiltersCount}</Badge>
              )}
            </Button>

            {/* Filters - Desktop */}
            <div className="hidden lg:flex items-center gap-4">
              <Select value={selectedCategory} onValueChange={(v) => handleFilterChange("category", v)}>
                <SelectTrigger className="w-40" data-testid="filter-category">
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

              <Select value={selectedCountry} onValueChange={(v) => handleFilterChange("country", v)}>
                <SelectTrigger className="w-40" data-testid="filter-country">
                  <SelectValue placeholder="Country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedType} onValueChange={(v) => handleFilterChange("type", v)}>
                <SelectTrigger className="w-40" data-testid="filter-type">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="manufacturer">Manufacturer</SelectItem>
                  <SelectItem value="stockist">Stockist</SelectItem>
                  <SelectItem value="supplier">Supplier</SelectItem>
                  <SelectItem value="distributor">Distributor</SelectItem>
                </SelectContent>
              </Select>

              {activeFiltersCount > 0 && (
                <Button variant="ghost" size="sm" onClick={clearFilters}>
                  <X className="h-4 w-4 mr-1" /> Clear
                </Button>
              )}
            </div>
          </div>

          {/* Filters - Mobile */}
          {showFilters && (
            <div className="lg:hidden grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4 pt-4 border-t">
              <Select value={selectedCategory} onValueChange={(v) => handleFilterChange("category", v)}>
                <SelectTrigger>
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

              <Select value={selectedCountry} onValueChange={(v) => handleFilterChange("country", v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedType} onValueChange={(v) => handleFilterChange("type", v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="manufacturer">Manufacturer</SelectItem>
                  <SelectItem value="stockist">Stockist</SelectItem>
                  <SelectItem value="supplier">Supplier</SelectItem>
                  <SelectItem value="distributor">Distributor</SelectItem>
                </SelectContent>
              </Select>

              {activeFiltersCount > 0 && (
                <Button variant="ghost" size="sm" onClick={clearFilters} className="col-span-full">
                  <X className="h-4 w-4 mr-1" /> Clear All Filters
                </Button>
              )}
            </div>
          )}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-muted-foreground">
            Showing {companies.length} of {pagination.total} suppliers
          </p>
        </div>

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-card border border-border p-6 animate-pulse">
                <div className="flex gap-4">
                  <div className="bg-muted h-16 w-16 rounded-sm"></div>
                  <div className="flex-1">
                    <div className="bg-muted h-5 w-3/4 mb-2"></div>
                    <div className="bg-muted h-4 w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : companies.length > 0 ? (
          <>
            {/* Directory List View */}
            <div className="border border-border divide-y divide-border bg-card">
              {companies.map((company) => (
                <Link
                  key={company.company_id}
                  to={`/suppliers/${company.company_id}`}
                  className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors"
                  data-testid={`company-row-${company.company_id}`}
                >
                  <div className="bg-primary/10 p-3 rounded-sm flex-shrink-0">
                    {company.logo ? (
                      <img src={company.logo} alt="" className="h-12 w-12 object-contain" />
                    ) : (
                      <Building2 className="h-12 w-12 text-primary" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-heading text-lg font-semibold uppercase tracking-tight truncate">
                        {company.name}
                      </h3>
                      {company.is_verified && (
                        <ShieldCheck className="h-4 w-4 text-accent flex-shrink-0" />
                      )}
                      {company.is_featured && (
                        <Badge className="bg-accent text-white text-xs">Featured</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {company.city}, {company.country}
                      </span>
                      <Badge variant="outline" className="text-xs uppercase">
                        {company.company_type}
                      </Badge>
                    </div>
                    {company.products && company.products.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {company.products.slice(0, 4).map((product, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {product}
                          </Badge>
                        ))}
                        {company.products.length > 4 && (
                          <Badge variant="secondary" className="text-xs">
                            +{company.products.length - 4} more
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="hidden sm:block text-right">
                    <p className="text-sm text-muted-foreground">{company.views || 0} views</p>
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
                  data-testid="pagination-prev"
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
                  data-testid="pagination-next"
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16 bg-card border border-border">
            <Building2 className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold">No Suppliers Found</h3>
            <p className="text-muted-foreground mt-2 mb-6">
              Try adjusting your search or filter criteria
            </p>
            <Button onClick={clearFilters} variant="outline">
              Clear All Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SupplierDirectory;
