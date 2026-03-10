import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Textarea } from "../components/ui/textarea";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import axios from "axios";
import { API, useAuth } from "../App";
import { toast } from "sonner";
import {
  MapPin,
  Clock,
  ArrowLeft,
  User,
  Mail,
  Package,
  FileText,
  Send,
  Building2
} from "lucide-react";

const RFQDetailPage = () => {
  const { rfqId } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [rfq, setRfq] = useState(null);
  const [responses, setResponses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  // Response form
  const [message, setMessage] = useState("");
  const [price, setPrice] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("");

  useEffect(() => {
    fetchRFQ();
    if (isAuthenticated) {
      fetchResponses();
    }
  }, [rfqId, isAuthenticated]);

  const fetchRFQ = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/rfqs/${rfqId}`, {
        withCredentials: true,
        headers: localStorage.getItem("token") 
          ? { Authorization: `Bearer ${localStorage.getItem("token")}` }
          : {}
      });
      setRfq(response.data);
    } catch (error) {
      console.error("Error fetching RFQ:", error);
      toast.error("RFQ not found");
      navigate("/rfqs");
    } finally {
      setLoading(false);
    }
  };

  const fetchResponses = async () => {
    try {
      const response = await axios.get(`${API}/rfqs/${rfqId}/responses`, {
        withCredentials: true,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      setResponses(response.data);
    } catch (error) {
      console.error("Error fetching responses:", error);
    }
  };

  const handleSubmitResponse = async (e) => {
    e.preventDefault();
    
    if (!message.trim()) {
      toast.error("Please enter a message");
      return;
    }

    setSubmitting(true);
    try {
      await axios.post(`${API}/rfqs/${rfqId}/responses`, {
        rfq_id: rfqId,
        message: message.trim(),
        price: price ? parseFloat(price) : null,
        delivery_time: deliveryTime || null
      }, {
        withCredentials: true,
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      
      toast.success("Response submitted successfully!");
      setMessage("");
      setPrice("");
      setDeliveryTime("");
      fetchResponses();
      fetchRFQ();
    } catch (error) {
      console.error("Error submitting response:", error);
      toast.error(error.response?.data?.detail || "Failed to submit response");
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="bg-muted h-8 w-1/2 mb-4"></div>
            <div className="bg-muted h-4 w-1/3 mb-8"></div>
            <div className="bg-muted h-48 w-full"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!rfq) return null;

  const isOwner = user?.user_id === rfq.buyer_id;
  const isSupplier = user?.role === "supplier" || user?.role === "admin";
  const canRespond = isSupplier && !isOwner && rfq.status === "open";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-primary py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Button 
            variant="ghost" 
            className="text-primary-foreground mb-4"
            onClick={() => navigate(-1)}
            data-testid="back-btn"
          >
            <ArrowLeft className="h-4 w-4 mr-2" /> Back
          </Button>
          
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <Badge 
                  variant={rfq.status === "open" ? "default" : "secondary"}
                  className={rfq.status === "open" ? "bg-green-500 text-white" : ""}
                >
                  {rfq.status}
                </Badge>
              </div>
              <h1 className="font-heading text-3xl md:text-4xl font-bold tracking-tight uppercase text-primary-foreground mt-2">
                {rfq.product_name}
              </h1>
              <div className="flex items-center gap-4 mt-3 text-primary-foreground/80 text-sm">
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {formatDate(rfq.created_at)}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {rfq.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* RFQ Details */}
            <div className="bg-card border border-border p-6">
              <h3 className="font-heading text-xl font-semibold uppercase tracking-tight mb-4">
                Request Details
              </h3>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                {rfq.brand && (
                  <div>
                    <p className="text-sm text-muted-foreground">Brand</p>
                    <p className="font-medium">{rfq.brand}</p>
                  </div>
                )}
                {rfq.part_number && (
                  <div>
                    <p className="text-sm text-muted-foreground">Part Number</p>
                    <p className="font-medium font-mono">{rfq.part_number}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-muted-foreground">Quantity</p>
                  <p className="font-medium">{rfq.quantity} units</p>
                </div>
                {rfq.delivery_timeline && (
                  <div>
                    <p className="text-sm text-muted-foreground">Delivery Timeline</p>
                    <p className="font-medium">{rfq.delivery_timeline}</p>
                  </div>
                )}
              </div>

              {rfq.description && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Description</p>
                  <p className="text-foreground/80 whitespace-pre-line">{rfq.description}</p>
                </div>
              )}
            </div>

            {/* Responses Section */}
            {isAuthenticated && (isOwner || isSupplier) && (
              <div className="bg-card border border-border p-6">
                <h3 className="font-heading text-xl font-semibold uppercase tracking-tight mb-4">
                  Responses ({responses.length})
                </h3>
                
                {responses.length > 0 ? (
                  <div className="space-y-4">
                    {responses.map((response) => (
                      <div 
                        key={response.response_id}
                        className="border border-border p-4 bg-muted/30"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <div className="bg-primary/10 p-2 rounded-sm">
                              <Building2 className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold">{response.company_name}</p>
                              <p className="text-sm text-muted-foreground">
                                {formatDate(response.created_at)}
                              </p>
                            </div>
                          </div>
                          {response.price && (
                            <div className="text-right">
                              <p className="text-sm text-muted-foreground">Quoted Price</p>
                              <p className="font-semibold text-accent">${response.price.toFixed(2)}</p>
                            </div>
                          )}
                        </div>
                        <p className="mt-4 text-foreground/80">{response.message}</p>
                        {response.delivery_time && (
                          <p className="mt-2 text-sm text-muted-foreground">
                            Delivery: {response.delivery_time}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">
                    No responses yet
                  </p>
                )}
              </div>
            )}

            {/* Response Form */}
            {canRespond && (
              <div className="bg-card border border-border p-6">
                <h3 className="font-heading text-xl font-semibold uppercase tracking-tight mb-4">
                  Submit Your Quote
                </h3>
                
                <form onSubmit={handleSubmitResponse} className="space-y-4">
                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      placeholder="Describe your offer, availability, and any relevant details..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="min-h-[120px] mt-1"
                      data-testid="response-message"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="price">Price (USD)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="mt-1"
                        data-testid="response-price"
                      />
                    </div>
                    <div>
                      <Label htmlFor="deliveryTime">Delivery Time</Label>
                      <Input
                        id="deliveryTime"
                        placeholder="e.g., 2-3 weeks"
                        value={deliveryTime}
                        onChange={(e) => setDeliveryTime(e.target.value)}
                        className="mt-1"
                        data-testid="response-delivery"
                      />
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-accent text-white hover:bg-accent/90 font-bold uppercase tracking-wider"
                    disabled={submitting}
                    data-testid="submit-response-btn"
                  >
                    {submitting ? (
                      <>Submitting...</>
                    ) : (
                      <>
                        <Send className="h-4 w-4 mr-2" /> Submit Quote
                      </>
                    )}
                  </Button>
                </form>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card border border-border p-6 sticky top-24">
              <h3 className="font-heading text-xl font-semibold uppercase tracking-tight mb-4">
                Buyer Information
              </h3>
              
              {isAuthenticated ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Posted By</p>
                      <p className="font-medium">{rfq.buyer_name}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Email</p>
                      <a href={`mailto:${rfq.buyer_email}`} className="font-medium text-accent hover:underline">
                        {rfq.buyer_email}
                      </a>
                    </div>
                  </div>

                  <div className="border-t pt-4 mt-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Package className="h-4 w-4" />
                      <span>{rfq.responses_count} responses received</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-muted-foreground mb-4">
                    Login to view buyer details and submit quotes
                  </p>
                  <Button 
                    className="w-full bg-accent text-white hover:bg-accent/90"
                    onClick={() => navigate('/login')}
                    data-testid="login-to-respond-btn"
                  >
                    Login to Respond
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RFQDetailPage;
