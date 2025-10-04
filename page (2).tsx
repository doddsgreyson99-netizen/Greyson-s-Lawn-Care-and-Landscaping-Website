"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Star, Phone, Mail } from "lucide-react"

function LandscapingWebsite() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    alert("Thank you for your inquiry! We'll get back to you soon.")
    setFormData({ name: "", email: "", phone: "", message: "" })
  }

  const packages = [
    {
      name: "Lawn Care",
      price: "$50",
      period: "/Weekly",
      description: "Perfect for lawn one cut at a time",
      features: ["Weekly lawn mowing", "Trimming & edging", "Weed removal", "Leaf removal"],
    },
    {
      name: "Landscaping",
      price: "$50",
      period: "/Hour",
      description: "Complete landscape transformation and maintenance",
      features: [
        "Everything in Lawn Care",
        "Seasonal plantings",
        "Gardening and Mulching",
      ],
      popular: true,
    },
    {
      name: "Commerical work",
      price: "$300",
      period: "/month",
      description: "Landscaping, Gardening, Lawncare",
      features: [
        "Everything in Landscaping",
        "Weekly detailed maintenance",
        "Custom hardscaping",
        "Outdoor lighting installation",
        "",
      ],
    },
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "Beverly Hills, CA",
      rating: 5,
      text: "Greysons Lawn care and Landscaping transformed our backyard into a paradise. Their attention to detail and professionalism is unmatched!",
    },
    {
      name: "Michael Chen",
      location: "Palo Alto, CA",
      rating: 5,
      text: "The team exceeded our expectations. Our property value increased significantly after their landscape redesign.",
    },
    {
      name: "Emily Rodriguez",
      location: "Santa Monica, CA",
      rating: 5,
      text: "Reliable, creative, and affordable. GreenScape has been maintaining our garden for 3 years now. Highly recommended!",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-primary font-sans">Greyson's Lawn Care and Landscaping</h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="#services" className="text-foreground hover:text-primary transition-colors">
                  Services
                </a>
                <a href="#pricing" className="text-foreground hover:text-primary transition-colors">
                  Pricing
                </a>
                <a href="#testimonials" className="text-foreground hover:text-primary transition-colors">
                  Testimonials
                </a>
                <a href="#contact" className="text-foreground hover:text-primary transition-colors">
                  Contact
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/beautiful-landscaped-garden-with-lush-green-lawn--.png')`,
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 font-sans text-balance">Transform Your Outdoor Space</h1>
          <p className="text-xl md:text-2xl mb-8 text-balance leading-relaxed">
            Professional Lawn Care and Landscaping Company that bring chnage to your yard, with quality work,
            and on going care.
          </p>
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Get Free Consultation
          </Button>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 font-sans">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              From design to maintenance, we provide comprehensive landscaping solutions for residential and commercial
              properties.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 bg-primary rounded"></div>
                </div>
                <CardTitle className="font-sans">Landscaping</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Mulching | Planting (trees, shrubs, and flowers) | Walkways and patios (stone, paver, rocks)
                </p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 bg-primary rounded"></div>
                </div>
                <CardTitle className="font-sans">Maintenance</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Leaf cleanup and removal | Snow removal (seasonal add-on) | Weed removal (by hand, no chemicals)
                </p>
              </CardContent>
            </Card>
           {/*   <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="w-8 h-8 bg-primary rounded"></div>
                </div>
              <CardTitle className="font-sans">Hardscaping</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">Patios | walkways | retaining walls</p>
              </CardContent>
            </Card>*/}  
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 font-sans">Pricing Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              Choose the perfect package for your landscaping needs. All packages include professional consultation and
              quality guarantee.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card
                key={index}
                className={`relative hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  pkg.popular ? "border-primary border-2" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-sans">{pkg.name}</CardTitle>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                    <span className="text-muted-foreground ml-1">{pkg.period}</span>
                  </div>
                  <CardDescription className="text-base">{pkg.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`w-full ${
                      pkg.popular
                        ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                        : "bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                    }`}
                    onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 font-sans">What Our Clients Say</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              Don't just take our word for it. Here's what our satisfied customers have to say about our landscaping
              services.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <blockquote className="text-muted-foreground italic mb-4 text-balance">
                    "{testimonial.text}"
                  </blockquote>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4 font-sans">Contact Information</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-balance">
              Ready to transform your outdoor space? Contact us today for a free and professional quote.
            </p>
          </div>
          <div className="grid lg:grid-cols-1 gap-12 max-w-2xl mx-auto">
            {/* Contact Information */}
            <div className="space-y-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <Phone className="h-6 w-6 text-primary mr-3" />
                    <div>
                      <h3 className="font-semibold font-sans">Phone</h3>
                      <p className="text-muted-foreground">(902) 292-3809</p>
                    </div>
                  </div>
                  <div className="flex items-center mb-4">
                    <Mail className="h-6 w-6 text-primary mr-3" />
                    <div>
                      <h3 className="font-semibold font-sans">Email</h3>
                      <p className="text-muted-foreground">greysonslawncareandlandscaping@gmail.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-4 font-sans">Business Hours</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Monday - Friday</span>
                      <span>7:00 PM - 9:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday</span>
                      <span>8:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4 font-sans">Greysons Lawn Care and Landscaping</h3>
            <p className="text-background/80 mb-6">
              Transforming your outdoor spaces with professional landscaping services since 2020.
            </p>
            <div className="flex justify-center space-x-6 text-sm">
              <a href="#" className="hover:text-primary transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                Terms of Service
              </a>
            </div>
            <div className="mt-6 pt-6 border-t border-background/20">
              <p className="text-background/60">© 2025 Greysons Lawn Care and Landscaping. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default LandscapingWebsite
