import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Shield,
  Zap,
  Users,
  Clock,
  CheckCircle,
  Award,
  TrendingUp,
  Flame,
  Radio,
  Droplets,
  Wind,
  Hammer,
  Code,
  Lock,
  Cloud,
  ArrowRight,
  Star,
  Briefcase,
  MapPin,
  Building2,
} from "lucide-react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    serviceType: "it_services",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitEnquiry = trpc.enquiry.submit.useMutation();

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleServiceTypeChange = (value: string) => {
    setFormData((prev) => ({ ...prev, serviceType: value as any }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await submitEnquiry.mutateAsync(formData);
      toast.success("Thank you! We'll contact you soon.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        serviceType: "it_services",
        message: "",
      });
    } catch (error) {
      toast.error("Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const stats = [
    { number: "15+", label: "Years Experience", icon: Award },
    { number: "500+", label: "Projects Completed", icon: TrendingUp },
    { number: "200+", label: "Happy Clients", icon: Users },
    { number: "24/7", label: "Support Available", icon: Clock },
  ];

  const services = [
    {
      icon: Code,
      title: "IT Services",
      description: "Remote & onsite support, managed services, and cybersecurity",
      color: "from-orange-400 to-orange-600",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/tzBnIasZpSmw_8677b843.jpeg",
    },
    {
      icon: Flame,
      title: "Fire Protection",
      description: "Comprehensive fire safety systems and solutions",
      color: "from-red-400 to-red-600",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/nfERNaWsQdxt_d0ec9b96.jpg",
    },
    {
      icon: Radio,
      title: "Low Current Systems",
      description: "Data, communication, and automation systems",
      color: "from-blue-400 to-blue-600",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/fAoIebI6dTfZ_4dc0ff33.jpg",
    },
    {
      icon: Zap,
      title: "Electrical Works",
      description: "Power installations and electrical infrastructure",
      color: "from-yellow-400 to-yellow-600",
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/kzU6LZJGqL2x_396be951.jpg",
    },
  ];

  const testimonials = [
    {
      name: "Ahmed Al Mansouri",
      company: "Emirates NBD",
      text: "Safety World provided exceptional IT support that transformed our operations. Highly recommended!",
      rating: 5,
    },
    {
      name: "Fatima Hassan",
      company: "Under Armour",
      text: "Their fire safety solutions are top-notch. Professional team and excellent service.",
      rating: 5,
    },
    {
      name: "Mohammed Al Zaabi",
      company: "Sharaf DG",
      text: "Outstanding support and quick response times. They truly care about their clients.",
      rating: 5,
    },
  ];

  const processSteps = [
    {
      number: "01",
      title: "Assessment",
      description: "We analyze your current needs and requirements",
    },
    {
      number: "02",
      title: "Planning",
      description: "Create a customized solution tailored to you",
    },
    {
      number: "03",
      title: "Implementation",
      description: "Deploy the solution with minimal disruption",
    },
    {
      number: "04",
      title: "Support",
      description: "Ongoing 24/7 support and maintenance",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Enhanced Hero Section with Image */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#1A1A1A] via-[#4A4A4A] to-[#FF8C42] text-white py-20 md:py-32">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/9nhPC98wtWGa_3c8341d3.jpg"
            alt="Hero background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/80 via-[#4A4A4A]/80 to-[#FF8C42]/80"></div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Your Complete <span className="text-[#FF8C42]">Technology</span> &
                <span className="text-[#D4AF37]"> Safety</span> Partner
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Premier IT services and comprehensive Fire & Safety solutions for
                businesses across all industries in Dubai.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/it-services">
                  <Button className="btn-orange text-lg px-8 py-3">
                    IT Services <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/fire-safety">
                  <Button className="btn-outline-orange text-lg px-8 py-3">
                    Fire & Safety <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>

            <div className="animate-fade-in-right hidden md:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF8C42] to-[#D4AF37] rounded-2xl blur-2xl opacity-30"></div>
                <div className="relative bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
                  <Shield className="w-24 h-24 text-[#FF8C42] mb-4 animate-float" />
                  <p className="text-2xl font-bold mb-2">Trusted by Leading Companies</p>
                  <p className="text-gray-300">
                    Serving 200+ clients across retail, banking, healthcare, and more
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Profile Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 card-premium text-center">
              <Building2 className="w-12 h-12 text-[#FF8C42] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Company</h3>
              <p className="text-[#4A4A4A]">Safety World Technical Services LLC</p>
              <p className="text-sm text-[#FF8C42] font-semibold mt-2">Est. 2009</p>
            </Card>
            <Card className="p-8 card-premium text-center">
              <MapPin className="w-12 h-12 text-[#FF8C42] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Location</h3>
              <p className="text-[#4A4A4A]">Al Satwa, Dubai</p>
              <p className="text-sm text-[#FF8C42] font-semibold mt-2">PO Box 53337</p>
            </Card>
            <Card className="p-8 card-premium text-center">
              <Briefcase className="w-12 h-12 text-[#FF8C42] mx-auto mb-4" />
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Experience</h3>
              <p className="text-[#4A4A4A]">15+ Years in Industry</p>
              <p className="text-sm text-[#FF8C42] font-semibold mt-2">500+ Projects</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="card-premium p-8 text-center animate-slide-up"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <Icon className="w-12 h-12 text-[#FF8C42] mx-auto mb-4" />
                  <div className="text-4xl font-bold text-[#1A1A1A] mb-2">
                    {stat.number}
                  </div>
                  <p className="text-[#4A4A4A] font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Safety World */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#1A1A1A]">
            Why Choose Safety World?
          </h2>
          <p className="text-center text-[#4A4A4A] text-lg mb-12 max-w-2xl mx-auto">
            We combine expertise, innovation, and customer commitment to deliver
            exceptional results
          </p>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "Money Back Guarantee",
                desc: "100% satisfaction guaranteed or your money back",
              },
              {
                icon: Clock,
                title: "One Month Free Trial",
                desc: "Experience our services risk-free for 30 days",
              },
              {
                icon: Users,
                title: "30 Min Free Consultation",
                desc: "Expert consultation to understand your needs",
              },
              {
                icon: Zap,
                title: "24/7 Support",
                desc: "Round-the-clock support for peace of mind",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="card-premium p-6 text-center animate-fade-in-up"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <Icon className="w-12 h-12 text-[#FF8C42] mx-auto mb-4" />
                  <h3 className="font-bold text-lg text-[#1A1A1A] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#4A4A4A] text-sm">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Overview with Images */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#1A1A1A]">
            Our Services
          </h2>
          <p className="text-center text-[#4A4A4A] text-lg mb-12 max-w-2xl mx-auto">
            Comprehensive solutions for both IT and Fire & Safety needs
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <Link key={idx} href={service.title === "IT Services" ? "/it-services" : "/fire-safety"}>
                  <div className="card-premium p-0 overflow-hidden cursor-pointer group h-full">
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[#FF8C42]/80 to-[#D4AF37]/80 group-hover:from-[#FF8C42]/60 group-hover:to-[#D4AF37]/60 transition-all duration-300"></div>
                    </div>
                    <div className="p-8">
                      <div className="flex items-center gap-3 mb-4">
                        <Icon className="w-8 h-8 text-[#FF8C42]" />
                        <h3 className="text-2xl font-bold text-[#1A1A1A] group-hover:text-[#FF8C42] transition-colors">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-[#4A4A4A] mb-4">{service.description}</p>
                      <div className="flex items-center text-[#FF8C42] font-semibold group-hover:translate-x-2 transition-transform">
                        Learn More <ArrowRight className="ml-2 w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#1A1A1A]">
            Trusted by Leading Companies
          </h2>
          <p className="text-center text-[#4A4A4A] mb-12 text-lg">
            We have successfully served hundreds of clients across diverse industries
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              "Under Armour",
              "Sharaf DG",
              "Emirates NBD",
              "Hugo Boss",
              "H&M",
              "In Flight Dubai",
              "IBO Medical Care",
              "ADIB Bank",
              "Cello Music",
              "Carters",
              "Starbucks",
              "Botanic Restaurant",
            ].map((client, idx) => (
              <Card
                key={idx}
                className="p-6 flex items-center justify-center text-center hover:shadow-lg hover:border-[#FF8C42] transition-all duration-300 hover:scale-105 transform"
              >
                <p className="font-semibold text-[#1A1A1A]">{client}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#1A1A1A]">
            How It Works
          </h2>
          <p className="text-center text-[#4A4A4A] mb-12 text-lg max-w-2xl mx-auto">
            Our streamlined process ensures quick implementation and maximum results
          </p>

          <div className="grid md:grid-cols-4 gap-6">
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="card-premium p-8 text-center">
                  <div className="text-5xl font-bold text-[#FF8C42] mb-4 opacity-20">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-[#4A4A4A]">{step.description}</p>
                </div>
                {idx < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-1 bg-[#FF8C42]"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#1A1A1A]">
            What Our Clients Say
          </h2>
          <p className="text-center text-[#4A4A4A] mb-12 text-lg">
            Real feedback from our satisfied clients
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <Card key={idx} className="p-8 card-premium">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#FF8C42] text-[#FF8C42]" />
                  ))}
                </div>
                <p className="text-[#4A4A4A] mb-6 italic">"{testimonial.text}"</p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-bold text-[#1A1A1A]">{testimonial.name}</p>
                  <p className="text-[#FF8C42] text-sm">{testimonial.company}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#1A1A1A]">
            Industries We Serve
          </h2>
          <p className="text-center text-[#4A4A4A] mb-12 text-lg">
            Expertise across diverse sectors
          </p>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "Real Estate",
              "Government",
              "Retail",
              "Banking",
              "Education",
              "Oil & Gas",
              "Hospitality",
              "Healthcare",
              "Insurance",
              "Technology",
              "Finance",
              "Manufacturing",
            ].map((industry, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-lg text-center font-semibold text-[#1A1A1A] hover:bg-[#FF8C42] hover:text-white transition-all duration-300 transform hover:scale-105 shadow-md border border-gray-200"
              >
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F5F5]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-[#1A1A1A]">
            Get in Touch
          </h2>
          <p className="text-center text-[#4A4A4A] mb-12 text-lg">
            Ready to transform your business? Contact us today for a free consultation
          </p>

          <Card className="p-8 md:p-12 bg-white border-2 border-[#FF8C42]/20">
            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">
                    Full Name *
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Your name"
                    required
                    className="border-[#FF8C42] focus:border-[#FF8C42] focus:ring-[#FF8C42]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">
                    Email *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    placeholder="your@email.com"
                    required
                    className="border-[#FF8C42] focus:border-[#FF8C42] focus:ring-[#FF8C42]"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">
                    Phone *
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    placeholder="+971 58 571 4496"
                    required
                    className="border-[#FF8C42] focus:border-[#FF8C42] focus:ring-[#FF8C42]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">
                    Company
                  </label>
                  <Input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleFormChange}
                    placeholder="Your company name"
                    className="border-[#FF8C42] focus:border-[#FF8C42] focus:ring-[#FF8C42]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">
                  Service Type *
                </label>
                <Select value={formData.serviceType} onValueChange={handleServiceTypeChange}>
                  <SelectTrigger className="border-[#FF8C42] focus:border-[#FF8C42] focus:ring-[#FF8C42]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="it_services">IT Services</SelectItem>
                    <SelectItem value="fire_safety">Fire & Safety</SelectItem>
                    <SelectItem value="both">Both Services</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">
                  Message
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleFormChange}
                  placeholder="Tell us about your requirements..."
                  rows={5}
                  className="border-[#FF8C42] focus:border-[#FF8C42] focus:ring-[#FF8C42]"
                />
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="btn-orange w-full text-lg py-3"
              >
                {isSubmitting ? "Sending..." : "Send Enquiry"}
              </Button>
            </form>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#FF8C42] to-[#D4AF37]">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Contact us today for a free 30-minute consultation with our experts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+971585714496">
              <Button className="bg-white text-[#FF8C42] hover:bg-gray-100 text-lg px-8 py-3 font-semibold">
                Call Now: +971 58 571 4496
              </Button>
            </a>
            <a href="mailto:support@safetyworld.ae">
              <Button variant="outline" className="border-white text-white hover:bg-white/20 text-lg px-8 py-3 font-semibold">
                Email Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
