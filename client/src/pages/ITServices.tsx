import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import {
  Cpu,
  Shield,
  Cloud,
  Users,
  Lock,
  Headphones,
  CheckCircle,
  ArrowRight,
  Phone,
  Mail,
  Monitor,
} from "lucide-react";

export default function ITServices() {
  const homeUserServices = [
    {
      icon: Headphones,
      title: "Remote IT Support",
      description: "Quick troubleshooting and support from anywhere",
    },
    {
      icon: Users,
      title: "Onsite IT Support",
      description: "Professional technicians at your location",
    },
    {
      icon: Cpu,
      title: "Home Automation",
      description: "Smart home setup and configuration",
    },
    {
      icon: Shield,
      title: "Home Security",
      description: "Security installations and monitoring",
    },
    {
      icon: Cloud,
      title: "WiFi Setup",
      description: "Optimized network installation",
    },
    {
      icon: Cpu,
      title: "Printer & Peripherals",
      description: "Installation and troubleshooting",
    },
  ];

  const smbServices = [
    {
      icon: Headphones,
      title: "Remote IT Support",
      description: "24/7 remote assistance for your business",
    },
    {
      icon: Users,
      title: "Onsite IT Support",
      description: "Dedicated on-site technical support",
    },
    {
      icon: Shield,
      title: "Annual Maintenance Contract",
      description: "Comprehensive IT maintenance plans",
    },
    {
      icon: Cloud,
      title: "Cloud Services",
      description: "Secure cloud infrastructure solutions",
    },
    {
      icon: Cpu,
      title: "IT Managed Services",
      description: "Complete IT management and monitoring",
    },
    {
      icon: Lock,
      title: "Cyber Security",
      description: "Advanced threat protection and compliance",
    },
  ];

  const enterpriseServices = [
    {
      icon: Cpu,
      title: "IT Managed Services",
      description: "Enterprise-grade IT management",
    },
    {
      icon: Users,
      title: "IT Outsourcing",
      description: "Complete IT operations outsourcing",
    },
    {
      icon: Shield,
      title: "IT Consultancy",
      description: "Strategic IT planning and consulting",
    },
    {
      icon: Lock,
      title: "Cyber Security Services",
      description: "Enterprise security infrastructure",
    },
    {
      icon: Cloud,
      title: "Data Protection",
      description: "Comprehensive data security solutions",
    },
    {
      icon: Cpu,
      title: "Data Centre Services",
      description: "Secure data centre infrastructure",
    },
  ];

  const differentiators = [
    {
      title: "Money Back Guarantee",
      description: "100% satisfaction guaranteed or your money back",
    },
    {
      title: "One Month Free Trial",
      description: "Experience our services completely risk-free",
    },
    {
      title: "30 Minute Free Consultation",
      description: "Expert guidance tailored to your specific needs",
    },
    {
      title: "24/7 Support",
      description: "Round-the-clock monitoring and support",
    },
  ];

  const ServiceGrid = ({ services }: { services: typeof homeUserServices }) => (
    <div className="grid md:grid-cols-3 gap-6">
      {services.map((service, idx) => {
        const Icon = service.icon;
        return (
          <Card key={idx} className="p-6 card-premium hover:shadow-lg hover:border-[#FF8C42] transition-all duration-300 transform hover:scale-105">
            <Icon className="w-10 h-10 text-[#FF8C42] mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-[#1A1A1A]">
              {service.title}
            </h3>
            <p className="text-[#4A4A4A]">{service.description}</p>
          </Card>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#1A1A1A] via-[#4A4A4A] to-[#FF8C42] text-white py-20 md:py-32">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/P9AU7vpixeM0_3c8341d3.jpg"
            alt="IT Services"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/80 via-[#4A4A4A]/80 to-[#FF8C42]/80"></div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Button variant="outline" className="mb-6 border-white text-white hover:bg-white/20">
              ← Back to Home
            </Button>
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Premium <span className="text-[#FF8C42]">IT Services</span> for Every Need
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl">
            Comprehensive IT support and services tailored for every business size - from home users to large enterprises
          </p>
          <a href="tel:+971585714496">
            <Button className="btn-orange text-lg">
              Get Started Today <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </a>
        </div>
      </section>

      {/* Home Users Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4 text-[#1A1A1A]">For Home Users</h2>
              <p className="text-[#4A4A4A] mb-6 text-lg">
                Reliable IT support and smart home solutions for your personal computing needs. Whether you need quick troubleshooting or comprehensive home automation, we've got you covered.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-[#4A4A4A]">
                  <CheckCircle className="w-5 h-5 text-[#FF8C42]" />
                  Expert technicians available 24/7
                </li>
                <li className="flex items-center gap-2 text-[#4A4A4A]">
                  <CheckCircle className="w-5 h-5 text-[#FF8C42]" />
                  Remote and onsite support options
                </li>
                <li className="flex items-center gap-2 text-[#4A4A4A]">
                  <CheckCircle className="w-5 h-5 text-[#FF8C42]" />
                  Affordable monthly plans
                </li>
              </ul>
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/tzBnIasZpSmw_8677b843.jpeg"
                alt="Home Users IT Support"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF8C42]/20 to-[#D4AF37]/20"></div>
            </div>
          </div>
          <ServiceGrid services={homeUserServices} />
        </div>
      </section>

      {/* SMB Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <div className="relative h-80 rounded-lg overflow-hidden order-2 md:order-1">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/fAoIebI6dTfZ_4dc0ff33.jpg"
                alt="SMB IT Solutions"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF8C42]/20 to-[#D4AF37]/20"></div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl font-bold mb-4 text-[#1A1A1A]">
                For Small & Medium Businesses
              </h2>
              <p className="text-[#4A4A4A] mb-6 text-lg">
                Scalable IT solutions designed to grow with your business. We provide comprehensive support that keeps your operations running smoothly.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-[#4A4A4A]">
                  <CheckCircle className="w-5 h-5 text-[#FF8C42]" />
                  Dedicated account managers
                </li>
                <li className="flex items-center gap-2 text-[#4A4A4A]">
                  <CheckCircle className="w-5 h-5 text-[#FF8C42]" />
                  Proactive monitoring and maintenance
                </li>
                <li className="flex items-center gap-2 text-[#4A4A4A]">
                  <CheckCircle className="w-5 h-5 text-[#FF8C42]" />
                  Cloud and security solutions
                </li>
              </ul>
            </div>
          </div>
          <ServiceGrid services={smbServices} />
        </div>
      </section>

      {/* Enterprise Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-4 text-[#1A1A1A]">For Enterprises</h2>
              <p className="text-[#4A4A4A] mb-6 text-lg">
                Enterprise-grade IT infrastructure and strategic consulting. We handle complex IT environments with precision and expertise.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-[#4A4A4A]">
                  <CheckCircle className="w-5 h-5 text-[#FF8C42]" />
                  Strategic IT planning and consulting
                </li>
                <li className="flex items-center gap-2 text-[#4A4A4A]">
                  <CheckCircle className="w-5 h-5 text-[#FF8C42]" />
                  Enterprise security infrastructure
                </li>
                <li className="flex items-center gap-2 text-[#4A4A4A]">
                  <CheckCircle className="w-5 h-5 text-[#FF8C42]" />
                  Dedicated support teams
                </li>
              </ul>
            </div>
            <div className="relative h-80 rounded-lg overflow-hidden">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/kzU6LZJGqL2x_396be951.jpg"
                alt="Enterprise IT Solutions"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF8C42]/20 to-[#D4AF37]/20"></div>
            </div>
          </div>
          <ServiceGrid services={enterpriseServices} />
        </div>
      </section>

      {/* Differentiators Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#1A1A1A]">
            Why Choose Safety World?
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {differentiators.map((item, idx) => (
              <Card key={idx} className="p-6 card-premium text-center">
                <h3 className="font-semibold text-lg mb-2 text-[#1A1A1A]">
                  {item.title}
                </h3>
                <p className="text-[#4A4A4A]">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#FF8C42] to-[#D4AF37]">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Upgrade Your IT Infrastructure?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Contact us today for a free 30-minute consultation with our IT experts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:+971585714496">
              <Button className="bg-white text-[#FF8C42] hover:bg-gray-100 text-lg px-8 py-3">
                <Phone className="mr-2 w-5 h-5" />
                Call: +971 58 571 4496
              </Button>
            </a>
            <a href="mailto:support@safetyworld.ae">
              <Button variant="outline" className="border-white text-white hover:bg-white/20 text-lg px-8 py-3">
                <Mail className="mr-2 w-5 h-5" />
                Email Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
