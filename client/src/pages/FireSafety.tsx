import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import {
  Flame,
  Zap,
  Droplets,
  Wind,
  Hammer,
  Radio,
  CheckCircle,
  ArrowRight,
  Phone,
  Mail,
} from "lucide-react";

export default function FireSafety() {
  const services = [
    {
      icon: Radio,
      title: "Low Current Systems",
      description:
        "Data and Communication, Fire Alarm Systems, Lighting Control, Video/Audio Intercom, Smart Automation, Fiber Optic & CAT6 Cabling, Emergency Lighting, CCTV",
      items: [
        "Data and Communication",
        "Fire Alarm System",
        "Lighting Control System",
        "Video and Audio Intercom",
        "Smart Home Automation",
        "Fiber Optic & CAT6 Cabling",
        "Emergency/Exit Lighting",
        "CCTV Systems",
      ],
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/fAoIebI6dTfZ_4dc0ff33.jpg",
    },
    {
      icon: Flame,
      title: "Fire Protection System",
      description:
        "Comprehensive fire safety infrastructure designed to protect lives and property",
      items: [
        "Fire Suppression Systems",
        "Fire Extinguishers",
        "Fire Hose Reels",
        "Fire Hydrant Systems",
        "Automatic Sprinkler Systems",
        "Dry and Wet Riser",
      ],
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/nfERNaWsQdxt_d0ec9b96.jpg",
    },
    {
      icon: Zap,
      title: "Electrical Works",
      description: "Professional electrical installation and maintenance services",
      items: [
        "Power Distribution",
        "Cable Installation",
        "Switchboard Setup",
        "Lighting Installation",
        "Emergency Power Systems",
        "Electrical Safety Inspection",
      ],
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/kzU6LZJGqL2x_396be951.jpg",
    },
    {
      icon: Droplets,
      title: "Plumbing Works",
      description: "Complete plumbing solutions for residential and commercial properties",
      items: [
        "Water Supply Systems",
        "Drainage Systems",
        "Pipe Installation",
        "Water Tank Setup",
        "Maintenance & Repairs",
        "Emergency Plumbing",
      ],
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/tzBnIasZpSmw_8677b843.jpeg",
    },
    {
      icon: Wind,
      title: "Air Conditioning & HVAC",
      description: "Climate control and ventilation systems for optimal comfort",
      items: [
        "AC Installation",
        "HVAC Systems",
        "Ventilation Design",
        "Ductwork Installation",
        "Maintenance Services",
        "Energy Efficiency Solutions",
      ],
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/foXXD3LtHtLz_6dcf2cfc.jpg",
    },
    {
      icon: Hammer,
      title: "Building Contracting",
      description: "Comprehensive construction and contracting services",
      items: [
        "General Construction",
        "Renovation & Refurbishment",
        "Interior Finishing",
        "Project Management",
        "Quality Assurance",
        "On-time Delivery",
      ],
      image: "https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/P9AU7vpixeM0_3c8341d3.jpg",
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

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#1A1A1A] via-[#4A4A4A] to-[#FF8C42] text-white py-20 md:py-32">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://d2xsxph8kpxj0f.cloudfront.net/310519663503237423/d25BREJzxLcwG49t5aa7jo/nfERNaWsQdxt_d0ec9b96.jpg"
            alt="Fire Safety"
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
            Comprehensive <span className="text-[#FF8C42]">Fire & Safety</span> Solutions
          </h1>
          <p className="text-xl text-gray-200 mb-8 max-w-2xl">
            Professional MEP (Mechanical, Electrical, Plumbing) and fire safety services for residential and commercial properties
          </p>
          <a href="tel:+971585714496">
            <Button className="btn-orange text-lg">
              Get Started Today <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </a>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-4 text-[#1A1A1A]">
            Our Services
          </h2>
          <p className="text-center text-[#4A4A4A] mb-12 text-lg">
            Complete MEP and fire safety solutions for every project
          </p>

          <div className="space-y-16">
            {services.map((service, idx) => {
              const Icon = service.icon;
              return (
                <div key={idx} className="grid md:grid-cols-2 gap-8 items-center">
                  {idx % 2 === 0 ? (
                    <>
                      <div>
                        <div className="relative h-80 rounded-lg overflow-hidden">
                          <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-[#FF8C42]/30 to-[#D4AF37]/30"></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <Icon className="w-10 h-10 text-[#FF8C42]" />
                          <h3 className="text-3xl font-bold text-[#1A1A1A]">
                            {service.title}
                          </h3>
                        </div>
                        <p className="text-[#4A4A4A] mb-6 text-lg">
                          {service.description}
                        </p>
                        <ul className="space-y-2 mb-8">
                          {service.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-[#FF8C42] flex-shrink-0 mt-1" />
                              <span className="text-[#4A4A4A]">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <div className="flex items-center gap-3 mb-4">
                          <Icon className="w-10 h-10 text-[#FF8C42]" />
                          <h3 className="text-3xl font-bold text-[#1A1A1A]">
                            {service.title}
                          </h3>
                        </div>
                        <p className="text-[#4A4A4A] mb-6 text-lg">
                          {service.description}
                        </p>
                        <ul className="space-y-2 mb-8">
                          {service.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <CheckCircle className="w-5 h-5 text-[#FF8C42] flex-shrink-0 mt-1" />
                              <span className="text-[#4A4A4A]">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <div className="relative h-80 rounded-lg overflow-hidden">
                          <img
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-r from-[#FF8C42]/30 to-[#D4AF37]/30"></div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-[#F5F5F5]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-[#1A1A1A]">
            Why Choose Safety World?
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            {differentiators.map((item, idx) => (
              <Card key={idx} className="p-6 card-premium text-center">
                <h3 className="text-lg font-bold text-[#1A1A1A] mb-2">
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
            Ready to Secure Your Property?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Contact us today for a free consultation with our fire safety and MEP experts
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
