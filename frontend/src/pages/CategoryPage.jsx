import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Badge } from "../components/ui/badge";
import axios from "axios";
import { API } from "../App";
import { 
  Wrench, 
  Ship, 
  Container, 
  Globe, 
  Anchor,
  Settings,
  Gauge,
  Shield,
  ArrowRight
} from "lucide-react";

const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}/categories`);
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  // Group categories by parent
  const parentCategories = categories.filter(c => !c.parent_id);
  const getChildCategories = (parentId) => categories.filter(c => c.parent_id === parentId);

  const categoryIcons = {
    "compressor": Gauge,
    "engine": Ship,
    "pump": Container,
    "electrical": Globe,
    "deck": Anchor,
    "navigation": Globe,
    "safety": Shield,
    "spare": Wrench,
    "valve": Settings
  };

  const getCategoryIcon = (name) => {
    const lowerName = name.toLowerCase();
    for (const [key, Icon] of Object.entries(categoryIcons)) {
      if (lowerName.includes(key)) {
        return Icon;
      }
    }
    return Wrench;
  };

  // Default categories if none exist
  const defaultCategories = [
    { 
      category_id: "1", 
      name: "Marine Compressor Spare Parts", 
      description: "High-quality compressor parts for marine applications",
      children: ["Air Compressor Parts", "Refrigeration Compressor Parts", "Gas Compressor Parts"]
    },
    { 
      category_id: "2", 
      name: "Marine Engine Spare Parts", 
      description: "Engine components for main and auxiliary engines",
      children: ["Main Engine Parts", "Auxiliary Engine Parts", "Turbocharger Parts"]
    },
    { 
      category_id: "3", 
      name: "Marine Pumps & Valves", 
      description: "Pumps and valves for all marine systems",
      children: ["Cargo Pumps", "Ballast Pumps", "Sea Water Pumps", "Valves"]
    },
    { 
      category_id: "4", 
      name: "Marine Electrical Equipment", 
      description: "Electrical systems and components",
      children: ["Generators", "Motors", "Switchboards", "Control Systems"]
    },
    { 
      category_id: "5", 
      name: "Deck Machinery", 
      description: "Equipment for deck operations",
      children: ["Winches", "Cranes", "Mooring Equipment", "Hatch Covers"]
    },
    { 
      category_id: "6", 
      name: "Navigation Equipment", 
      description: "Navigation and communication systems",
      children: ["Radar Systems", "GPS", "Communication Equipment", "ECDIS"]
    },
    { 
      category_id: "7", 
      name: "Safety Equipment", 
      description: "Life-saving and fire-fighting equipment",
      children: ["Life Boats", "Life Rafts", "Fire Fighting", "Personal Safety"]
    },
    { 
      category_id: "8", 
      name: "Ship Spare Parts", 
      description: "General spare parts for vessels",
      children: ["Hull Parts", "Propeller & Shaft", "Steering Gear", "Accommodation"]
    }
  ];

  const displayCategories = categories.length > 0 
    ? parentCategories.map(cat => ({
        ...cat,
        children: getChildCategories(cat.category_id).map(c => c.name)
      }))
    : defaultCategories;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl md:text-5xl font-bold tracking-tight uppercase text-primary-foreground">
            Browse Categories
          </h1>
          <p className="text-primary-foreground/80 mt-2">
            Find suppliers by marine equipment category
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-card border border-border p-6 animate-pulse">
                <div className="bg-muted h-8 w-3/4 mb-4"></div>
                <div className="bg-muted h-4 w-full mb-2"></div>
                <div className="bg-muted h-4 w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayCategories.map((category) => {
              const IconComponent = getCategoryIcon(category.name);
              return (
                <Link
                  key={category.category_id}
                  to={`/categories/${category.category_id}`}
                  className="group bg-card border border-border p-6 hover:border-primary/50 hover:shadow-md transition-all"
                  data-testid={`category-card-${category.category_id}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-4 rounded-sm group-hover:bg-accent/10 transition-colors">
                      <IconComponent className="h-8 w-8 text-primary group-hover:text-accent" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className="font-heading text-xl font-semibold uppercase tracking-tight group-hover:text-accent transition-colors">
                          {category.name}
                        </h3>
                        <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-accent transition-colors" />
                      </div>
                      {category.description && (
                        <p className="text-muted-foreground mt-2 text-sm">
                          {category.description}
                        </p>
                      )}
                      {category.children && category.children.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-4">
                          {category.children.slice(0, 4).map((child, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {child}
                            </Badge>
                          ))}
                          {category.children.length > 4 && (
                            <Badge variant="secondary" className="text-xs">
                              +{category.children.length - 4} more
                            </Badge>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* CTA */}
        <div className="mt-12 bg-muted/50 border border-border p-8 text-center">
          <h3 className="font-heading text-2xl font-bold uppercase tracking-tight mb-2">
            Can't Find Your Category?
          </h3>
          <p className="text-muted-foreground mb-4">
            Contact us to add new categories or explore our full supplier directory
          </p>
          <Link 
            to="/suppliers"
            className="inline-flex items-center gap-2 text-accent font-bold hover:underline"
          >
            Browse All Suppliers <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
