"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Globe,
  Users,
  CheckCircle,
  Star,
  ArrowRight,
  Mail,
  MapPin,
  Shield,
  Clock,
  Award,
  Languages,
  FileText,
  Eye,
  Menu,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"

export default function HomePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    projectType: '',
    projectDetails: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmitToWhatsApp = () => {
    const { name, email, company, projectType, projectDetails } = formData;
    
    // Validation
    if (!name || !email || !projectType || !projectDetails) {
      alert('Please fill in all required fields (Name, Email, Project Type, and Project Details)');
      return;
    }
    
    // Create WhatsApp message in English
    let message = `Hello, I would like to order translation services from WordsPartner.\n\n`;
    message += `📋 ORDER DETAILS:\n`;
    message += `👤 Name: ${name}\n`;
    message += `📧 Email: ${email}\n`;
    if (company) {
      message += `🏢 Company: ${company}\n`;
    }
    message += `📝 Project Type: ${projectType}\n`;
    message += `📄 Project Details: ${projectDetails}\n\n`;
    message += `Please provide me with a detailed proposal including timeline and pricing. Thank you!`;
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/6282137497277?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40 relative overflow-hidden">
      <CustomStyles />
      {/* Global Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Floating 3D Objects */}
        <div
          className="absolute top-20 left-10 w-8 h-8 bg-gradient-to-br from-blue-400/30 to-cyan-400/30 rounded-full shadow-lg animate-bounce"
          style={{
            animationDelay: "0s",
            animationDuration: "4s",
            transform: "rotateX(45deg) rotateY(45deg)",
            boxShadow: "0 10px 25px rgba(59, 130, 246, 0.15)",
          }}
        ></div>
        <div
          className="absolute top-40 right-20 w-6 h-12 bg-gradient-to-t from-purple-400/25 to-pink-400/25 rounded-full animate-pulse"
          style={{
            animationDelay: "1s",
            animationDuration: "3s",
            transform: "rotateZ(25deg) rotateX(30deg)",
            boxShadow: "0 8px 20px rgba(147, 51, 234, 0.12)",
          }}
        ></div>
        <div
          className="absolute top-60 left-1/2 w-10 h-6 bg-gradient-to-r from-emerald-400/20 to-teal-400/20 rounded-lg animate-bounce"
          style={{
            animationDelay: "2s",
            animationDuration: "5s",
            transform: "rotateY(60deg) rotateZ(-15deg)",
            boxShadow: "0 12px 30px rgba(16, 185, 129, 0.1)",
          }}
        ></div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/70 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70 shadow-sm">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-white-500 to-white-600 rounded-lg shadow-lg">
                <Image src="/logo.png" alt="WordsPartner Logo" width={24} height={24} className="object-contain" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">WordsPartner</h1>
                <p className="text-xs text-gray-500">Your Reliable Partner</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <Link
                href="#about"
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors scroll-smooth"
              >
                About
              </Link>
              <Link
                href="#services"
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors scroll-smooth"
              >
                Services
              </Link>
              <Link
                href="#projects"
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors scroll-smooth"
              >
                Projects
              </Link>
              <Link
                href="#team"
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors scroll-smooth"
              >
                Team
              </Link>
              <Link
                href="#contact"
                className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors scroll-smooth"
              >
                Contact
              </Link>
              <Button 
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg"
                onClick={() => window.open('https://wa.me/6282137497277?text=Halo%2C%20saya%20berminat%20untuk%20memesan%20layanan%20terjemahan%20dari%20WordsPartner', '_blank')}
              >
                Order via WhatsApp
              </Button>
            </nav>

            <Button variant="ghost" size="sm" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 relative z-10">
        {/* Hero Section */}
        <section className="relative py-8 lg:py-16 bg-gradient-to-br from-blue-50/60 via-indigo-50/40 to-purple-50/30 overflow-hidden">
          {/* Section Lighting */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-300/20 to-cyan-300/15 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-gradient-to-l from-indigo-300/15 to-purple-300/20 rounded-full blur-3xl"></div>
          </div>

          {/* 3D Objects */}
          <div
            className="absolute top-20 right-10 w-16 h-16 bg-gradient-to-br from-blue-400/25 to-indigo-400/25 rounded-2xl animate-pulse shadow-2xl"
            style={{ transform: "rotateX(45deg) rotateY(45deg) rotateZ(15deg)" }}
          ></div>
          <div
            className="absolute bottom-20 left-10 w-12 h-20 bg-gradient-to-t from-purple-400/20 to-pink-400/20 rounded-full animate-bounce shadow-xl"
            style={{ animationDuration: "4s", transform: "rotateY(30deg)" }}
          ></div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-8">
                  <div className="space-y-6">
                    <Badge
                      variant="outline"
                      className="w-fit bg-blue-50/80 text-blue-700 border-blue-200/60 backdrop-blur-sm"
                    >
                      🏛️ Since 2017 • Yogyakarta, Indonesia
                    </Badge>
                    <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                      Professional
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 block">
                        Translation
                      </span>
                      Services
                    </h1>
                    <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                      Your reliable partner for high-quality translation services. Specializing in gaming content with
                      over 6 years of industry experience.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-3 shadow-lg"
                      onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      Start Your Project
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="px-8 py-3 bg-white/80 backdrop-blur-sm border-gray-200/60 hover:bg-white/90"
                      onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                      View Portfolio
                    </Button>
                  </div>

                  <div className="grid grid-cols-3 gap-6 pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                        6+
                      </div>
                      <div className="text-sm text-gray-500">Years Experience</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                        1M+
                      </div>
                      <div className="text-sm text-gray-500">Words Translated</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                        100+
                      </div>
                      <div className="text-sm text-gray-500">Projects Done</div>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div className="relative z-10">
                    <Image
                      src="/heros.png?height=500&width=600&text=Professional Translation Team"
                      width="600"
                      height="500"
                      alt="WordsPartner Translation Team"
                      className="w-full rounded-2xl shadow-2xl"
                    />
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-indigo-400/20 rounded-2xl blur-xl"></div>
                  <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-2xl blur-xl"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Bar */}
        <section className="py-8 bg-gradient-to-r from-slate-50/90 via-blue-50/60 to-indigo-50/40 border-y border-gray-200/50 backdrop-blur-sm relative overflow-hidden">
          {/* Section Lighting */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute left-0 top-0 w-full h-full bg-gradient-to-r from-emerald-100/10 via-transparent to-blue-100/10"></div>
          </div>

          {/* 3D Objects */}
          <div className="absolute top-2 left-20 w-4 h-4 bg-gradient-to-br from-emerald-400/30 to-teal-400/30 rounded-full animate-pulse shadow-lg"></div>
          <div
            className="absolute bottom-2 right-20 w-6 h-6 bg-gradient-to-br from-blue-400/25 to-cyan-400/25 rounded-lg animate-bounce shadow-lg"
            style={{ animationDuration: "3s" }}
          ></div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-700">TEP Process</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Shield className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-700">Zero Leaks Policy</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Clock className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-700">Fast Delivery</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Award className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-700">24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="py-20 lg:py-32 relative bg-gradient-to-br from-slate-50/80 via-blue-50/40 to-purple-50/30 overflow-hidden"
        >
          {/* Section Lighting */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 left-1/3 w-80 h-80 bg-gradient-to-r from-blue-200/15 to-indigo-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-1/3 w-96 h-96 bg-gradient-to-l from-purple-200/15 to-pink-200/20 rounded-full blur-3xl"></div>
          </div>

          {/* 3D Objects */}
          <div
            className="absolute top-32 right-16 w-14 h-14 bg-gradient-to-br from-purple-400/20 to-indigo-400/25 rounded-3xl animate-pulse shadow-xl"
            style={{ transform: "rotateX(60deg) rotateY(-30deg)" }}
          ></div>
          <div
            className="absolute bottom-32 left-16 w-8 h-16 bg-gradient-to-t from-blue-400/25 to-cyan-400/20 rounded-full animate-bounce shadow-lg"
            style={{ animationDuration: "5s", transform: "rotateZ(15deg)" }}
          ></div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-start">
                {/* Left Column - Our Story */}
                <div className="space-y-8">
                  <div className="space-y-4">
                    <Badge
                      variant="outline"
                      className="bg-blue-50/80 text-blue-700 border-blue-200/60 backdrop-blur-sm"
                    >
                      Our Story
                    </Badge>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">From Yogyakarta to Global Markets</h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      Coming from Yogyakarta "the education city" with more than 20 universities full of talented and
                      bright students, WordsPartner was founded in 2017 with our main goal to accommodate the growing
                      needs of clients' business, assisting them in expanding their market to Indonesia.
                    </p>
                  </div>

                  <div className="relative max-w-md mx-auto">
                    <Image
                      src="/story.png?height=240&width=400&text=WordsPartner Office Yogyakarta"
                      width="400"
                      height="240"
                      alt="WordsPartner Office"
                      className="w-full rounded-xl shadow-lg"
                    />
                    <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-sm border border-white/20">
                      <div className="text-sm font-semibold text-gray-900">Yogyakarta Office</div>
                      <div className="text-xs text-gray-600">The Education City</div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Our Vision */}
                <div className="space-y-8">
                  <div className="space-y-4">
                    <Badge
                      variant="outline"
                      className="bg-purple-50/80 text-purple-700 border-purple-200/60 backdrop-blur-sm"
                    >
                      Our Vision
                    </Badge>
                    <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Building Excellence Together</h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      Our vision drives everything we do - from creating an inspiring workplace to delivering
                      exceptional results that help our clients succeed in the global market.
                    </p>
                  </div>

                  <div className="grid gap-4">
                    {[
                      {
                        icon: Users,
                        title: "Be a Great Place to Work",
                        description: "Creating an inspiring work environment for our talented team",
                      },
                      {
                        icon: Award,
                        title: "Outstanding Customer Service",
                        description: "Delivering exceptional support and communication at every step",
                      },
                      {
                        icon: CheckCircle,
                        title: "Flawless Processes & Quality",
                        description: "Maintaining the highest standards through our proven TEP methodology",
                      },
                      {
                        icon: Globe,
                        title: "Reasonable Return on Investment",
                        description: "Providing cost-effective solutions that deliver real business value",
                      },
                    ].map((vision, index) => (
                      <div
                        key={index}
                        className="flex items-start space-x-4 p-4 bg-white/70 backdrop-blur-sm rounded-lg border border-gray-100/60 hover:shadow-sm transition-all hover:bg-white/80"
                      >
                        <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-purple-100/80 to-purple-200/80 rounded-lg flex items-center justify-center backdrop-blur-sm">
                          <vision.icon className="h-5 w-5 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 mb-1">{vision.title}</h4>
                          <p className="text-sm text-gray-600 leading-relaxed">{vision.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-6 bg-gradient-to-br from-purple-50/80 to-indigo-50/80 rounded-xl backdrop-blur-sm border border-purple-100/60">
                    <div className="grid grid-cols-2 gap-6 text-center">
                      <div>
                        <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
                          2017
                        </div>
                        <div className="text-sm text-gray-600">Founded</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600">
                          20+
                        </div>
                        <div className="text-sm text-gray-600">Universities in City</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="py-20 lg:py-24 bg-gradient-to-br from-emerald-50/60 via-blue-50/40 to-cyan-50/30 relative overflow-hidden"
        >
          {/* Section Lighting */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 left-1/4 w-96 h-96 bg-gradient-to-r from-emerald-200/15 to-teal-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-gradient-to-l from-blue-200/15 to-cyan-200/20 rounded-full blur-3xl"></div>
          </div>

          {/* 3D Objects */}
          <div
            className="absolute top-24 right-12 w-12 h-12 bg-gradient-to-br from-emerald-400/25 to-teal-400/30 rounded-2xl animate-pulse shadow-xl"
            style={{ transform: "rotateX(45deg) rotateZ(-20deg)" }}
          ></div>
          <div
            className="absolute bottom-24 left-12 w-6 h-14 bg-gradient-to-t from-cyan-400/20 to-blue-400/25 rounded-full animate-bounce shadow-lg"
            style={{ animationDuration: "4.5s", transform: "rotateY(45deg)" }}
          ></div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-7xl mx-auto">
              {/* Section Header */}
              <div className="text-center space-y-6 mb-20">
                <Badge variant="outline" className="bg-white/80 backdrop-blur-sm border-gray-200/60">
                  Our Solution
                </Badge>
                <h2 className="text-3xl lg:text-5xl font-bold text-gray-900">
                  Excellence in Every
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600 block">
                    Translation Project
                  </span>
                </h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                  We treat each project with the same commitment to quality and dedication.
                </p>
              </div>

              {/* Key Features Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                <div className="group p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200/60 hover:bg-white/80 hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                  <div className="w-14 h-14 bg-gradient-to-br from-emerald-100/80 to-emerald-200/80 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Award className="h-7 w-7 text-emerald-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">Quality Excellence</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Uncompromising commitment to delivering exceptional quality in every translation project.
                  </p>
                </div>

                <div className="group p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200/60 hover:bg-white/80 hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-100/80 to-blue-200/80 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Clock className="h-7 w-7 text-blue-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">Fast Turnaround</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Quick delivery times without compromising on quality or accuracy standards.
                  </p>
                </div>

                <div className="group p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200/60 hover:bg-white/80 hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                  <div className="w-14 h-14 bg-gradient-to-br from-purple-100/80 to-purple-200/80 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Users className="h-7 w-7 text-purple-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">Technical Expertise</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Advanced technical competence across various industries and specialized fields.
                  </p>
                </div>

                <div className="group p-6 bg-white/70 backdrop-blur-sm rounded-2xl shadow-sm border border-gray-200/60 hover:bg-white/80 hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-100/80 to-cyan-200/80 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <Shield className="h-7 w-7 text-cyan-600" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2 text-lg">Flexible Support</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Adaptable customer support team ready to meet your unique project requirements.
                  </p>
                </div>
              </div>

              {/* Project Management Highlight */}
              <div className="mb-20">
                <div className="bg-gradient-to-br from-white/80 to-blue-50/60 backdrop-blur-sm rounded-3xl p-8 lg:p-12 shadow-lg border border-gray-200/60">
                  <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                          <Users className="h-8 w-8 text-white" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-gray-900">Dedicated Project Manager</h3>
                          <p className="text-blue-600 font-medium">For Every Single Project</p>
                        </div>
                      </div>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        Every project gets a dedicated project manager who coordinates for effective & efficient
                        productivity, ensuring seamless communication and timely delivery.
                      </p>
                      <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-5 w-5 text-emerald-500" />
                          <span className="text-gray-700 font-medium">Personal Coordination</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-5 w-5 text-emerald-500" />
                          <span className="text-gray-700 font-medium">Progress Tracking</span>
                        </div>
                      </div>
                    </div>
                    <div className="relative">
                      <div className="w-full h-64 bg-gradient-to-br from-blue-100/50 to-indigo-100/50 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-blue-200/30">
                        <div className="text-center space-y-4">
                          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-xl">
                            <Users className="h-10 w-10 text-white" />
                          </div>
                          <div className="space-y-2">
                            <p className="font-bold text-gray-900 text-lg">1:1 Project Management</p>
                            <p className="text-gray-600">Dedicated Support Throughout</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* TEP Process Header */}
              <div className="text-center space-y-6 mb-16">
                <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-emerald-50/80 to-blue-50/80 px-6 py-3 rounded-full backdrop-blur-sm border border-emerald-200/60">
                  <Award className="h-5 w-5 text-emerald-600" />
                  <span className="font-semibold text-emerald-700">TEP Quality Process</span>
                </div>
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900">
                  By implementing TEP (Translation, Editing, Proofreading),
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-blue-600 block">
                    the quality of deliverable will be exceptional.
                  </span>
                </h3>
              </div>

              {/* TEP Process Cards */}
              <div className="grid md:grid-cols-3 gap-8">
                <Card className="group text-center bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-xl transition-all duration-500 hover:bg-white/80 border-gray-200/60 hover:-translate-y-3">
                  <CardHeader className="pb-4">
                    <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-100/80 to-blue-200/80 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Languages className="h-10 w-10 text-blue-600" />
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                      1
                    </div>
                    <CardTitle className="text-2xl mb-3">Translation</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600 leading-relaxed">
                      We have a team of translators coming from various expertise.
                    </p>
                    <div className="pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                        <span className="text-sm font-medium text-blue-600">Expert Linguists</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="group text-center bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-xl transition-all duration-500 hover:bg-white/80 border-gray-200/60 hover:-translate-y-3">
                  <CardHeader className="pb-4">
                    <div className="mx-auto w-20 h-20 bg-gradient-to-br from-emerald-100/80 to-emerald-200/80 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <FileText className="h-10 w-10 text-emerald-600" />
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                      2
                    </div>
                    <CardTitle className="text-2xl mb-3">Editing</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600 leading-relaxed">
                      Our team of experienced senior editors are always ready to spot errors and improve the
                      translation.
                    </p>
                    <div className="pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                        <span className="text-sm font-medium text-emerald-600">Senior Editors</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="group text-center bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-xl transition-all duration-500 hover:bg-white/80 border-gray-200/60 hover:-translate-y-3">
                  <CardHeader className="pb-4">
                    <div className="mx-auto w-20 h-20 bg-gradient-to-br from-purple-100/80 to-purple-200/80 rounded-2xl flex items-center justify-center mb-6 backdrop-blur-sm group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Eye className="h-10 w-10 text-purple-600" />
                    </div>
                    <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-lg font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                      3
                    </div>
                    <CardTitle className="text-2xl mb-3">Proofreading</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600 leading-relaxed">
                      We treat this last step as the most crucial part to maintain the quality of our translation.
                    </p>
                    <div className="pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-center space-x-2">
                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                        <span className="text-sm font-medium text-purple-600">Final Quality Check</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Our Workflow Section */}
        <section className="py-12 lg:py-20 relative bg-gradient-to-br from-slate-50/80 via-blue-50/40 to-indigo-50/30 overflow-hidden">
          {/* Section Lighting */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 left-1/3 w-80 h-80 bg-gradient-to-r from-blue-200/15 to-indigo-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-1/3 w-96 h-96 bg-gradient-to-l from-purple-200/15 to-blue-200/20 rounded-full blur-3xl"></div>
          </div>

          {/* 3D Objects */}
          <div
            className="absolute top-32 right-16 w-14 h-14 bg-gradient-to-br from-blue-400/20 to-indigo-400/25 rounded-3xl animate-pulse shadow-xl"
            style={{ transform: "rotateX(60deg) rotateY(-30deg)" }}
          ></div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="text-center space-y-4 mb-16">
                <Badge variant="outline" className="bg-white/80 backdrop-blur-sm border-gray-200/60">
                  Process
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Our Workflow</h2>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <Card className="text-center bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-all hover:bg-white/80 border-gray-200/60">
                  <CardHeader className="pb-4">
                    <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-100/80 to-blue-200/80 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                      <FileText className="h-8 w-8 text-blue-600" />
                    </div>
                    <CardTitle className="text-xl">Preparation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      We listen to the client needs, gather the terminology and adjust the style of content.
                    </p>
                  </CardContent>
                </Card>

                <Card className="text-center bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-all hover:bg-white/80 border-gray-200/60">
                  <CardHeader className="pb-4">
                    <div className="mx-auto w-16 h-16 bg-gradient-to-br from-emerald-100/80 to-emerald-200/80 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                      <Languages className="h-8 w-8 text-emerald-600" />
                    </div>
                    <CardTitle className="text-xl">Translation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      Our expert team will now translate the content, and transfers the content from the source language
                      into the target language.
                    </p>
                  </CardContent>
                </Card>

                <Card className="text-center bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-all hover:bg-white/80 border-gray-200/60">
                  <CardHeader className="pb-4">
                    <div className="mx-auto w-16 h-16 bg-gradient-to-br from-purple-100/80 to-purple-200/80 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
                      <CheckCircle className="h-8 w-8 text-purple-600" />
                    </div>
                    <CardTitle className="text-xl">Review & Delivery</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      We don't want any troubles, so we review the content before we deliver the final file to the
                      client.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Security Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-br from-red-50/60 via-orange-50/40 to-yellow-50/30 relative overflow-hidden">
          {/* Section Lighting */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 left-1/4 w-96 h-96 bg-gradient-to-r from-red-200/15 to-orange-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-gradient-to-l from-yellow-200/15 to-orange-200/20 rounded-full blur-3xl"></div>
          </div>

          {/* 3D Objects */}
          <div
            className="absolute top-24 right-20 w-12 h-16 bg-gradient-to-t from-red-400/25 to-orange-400/30 rounded-2xl animate-pulse shadow-xl"
            style={{ transform: "rotateX(45deg) rotateZ(20deg)" }}
          ></div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-4xl mx-auto text-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <Badge variant="outline" className="bg-white/80 backdrop-blur-sm border-gray-200/60">
                    Security
                  </Badge>
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Your content is safe with us</h2>
                </div>

                <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200/60">
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-20 h-20 bg-gradient-to-br from-red-100/80 to-orange-200/80 rounded-full flex items-center justify-center backdrop-blur-sm">
                      <Shield className="h-10 w-10 text-red-600" />
                    </div>
                  </div>
                  <p className="text-xl text-gray-600 leading-relaxed mb-6">
                    We understand that keeping secrets is difficult in this era. Leaks are everywhere, but don't worry,
                    all of your contents are safe with us.
                  </p>
                  <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-red-50/80 to-orange-50/80 px-6 py-3 rounded-full backdrop-blur-sm border border-red-100/60">
                    <Shield className="h-5 w-5 text-red-600" />
                    <span className="font-semibold text-red-700">We tolerate zero leaks for your convenience.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section - Animated Carousel Design */}
        <section
          id="projects"
          className="py-20 lg:py-24 bg-gradient-to-br from-slate-50/80 via-blue-50/40 to-indigo-50/30 relative overflow-hidden"
        >
          {/* Section Lighting */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-200/15 to-indigo-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-gradient-to-l from-cyan-200/15 to-blue-200/20 rounded-full blur-3xl"></div>
          </div>

          {/* 3D Objects */}
          <div
            className="absolute top-32 right-24 w-12 h-12 bg-gradient-to-br from-blue-400/25 to-indigo-400/30 rounded-3xl animate-pulse shadow-xl"
            style={{ transform: "rotateX(60deg) rotateY(30deg)" }}
          ></div>
          <div
            className="absolute bottom-32 left-24 w-8 h-16 bg-gradient-to-t from-indigo-400/20 to-blue-400/25 rounded-full animate-bounce shadow-lg"
            style={{ animationDuration: "4s", transform: "rotateZ(-20deg)" }}
          ></div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-12 gap-12 items-start">
                {/* Left Column - Title */}
                <div className="lg:col-span-4 space-y-8">
                  <div className="flex items-center space-x-3 mb-8">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                      <Globe className="h-7 w-7 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-blue-600">WordsPartner</div>
                      <div className="text-xs text-gray-500">Portfolio</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h2 className="text-4xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-600 leading-tight">
                      Our
                      <br />
                      Major
                      <br />
                      Projects
                      <br />
                      History
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      A comprehensive showcase of our successful translation projects across gaming and technical
                      industries.
                    </p>
                  </div>

                  <div className="p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200/60">
                    <h3 className="font-bold text-gray-900 mb-4">Project Statistics</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                          15+
                        </div>
                        <div className="text-sm text-gray-600">Major Projects</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                          3M+
                        </div>
                        <div className="text-sm text-gray-600">Words Translated</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Animated Carousel */}
                <div className="lg:col-span-8">
                  <ProjectsCarousel />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* From Gamers to Gamers Section */}
        <section className="py-12 lg:py-20 bg-gradient-to-br from-violet-50/60 via-purple-50/40 to-indigo-50/30 relative overflow-hidden">
          {/* Section Lighting */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 left-1/4 w-96 h-96 bg-gradient-to-r from-violet-200/15 to-purple-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-gradient-to-l from-indigo-200/15 to-purple-200/20 rounded-full blur-3xl"></div>
          </div>

          {/* 3D Objects */}
          <div
            className="absolute top-24 right-16 w-16 h-12 bg-gradient-to-r from-violet-400/25 to-purple-400/30 rounded-3xl animate-pulse shadow-xl"
            style={{ transform: "rotateX(45deg) rotateY(-30deg)" }}
          ></div>
          <div
            className="absolute bottom-24 left-16 w-10 h-14 bg-gradient-to-t from-purple-400/20 to-indigo-400/25 rounded-full animate-bounce shadow-lg"
            style={{ animationDuration: "4.8s", transform: "rotateZ(25deg)" }}
          ></div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                {/* Left Column - Content */}
                <div className="space-y-8">
                  <div className="space-y-6">
                    <Badge variant="outline" className="bg-white/80 backdrop-blur-sm border-gray-200/60">
                      Gaming Expertise
                    </Badge>
                    <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 leading-tight">
                      From Gamers
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-600 block">
                        to Gamers
                      </span>
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed">
                      We do not ONLY translate, but we PLAY and ENJOY the games as we are translating.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200/60 hover:bg-white/80 transition-all">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-violet-100/80 to-purple-200/80 rounded-xl flex items-center justify-center backdrop-blur-sm">
                          <Award className="h-6 w-6 text-violet-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 mb-2 text-lg">6+ Years of Gaming Experience</h3>
                          <p className="text-gray-600 leading-relaxed">
                            Rest assured, our team has 6+ years of experience in this industry.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200/60 hover:bg-white/80 transition-all">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-purple-100/80 to-indigo-200/80 rounded-xl flex items-center justify-center backdrop-blur-sm">
                          <Users className="h-6 w-6 text-purple-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 mb-2 text-lg">Indie to AAA Games</h3>
                          <p className="text-gray-600 leading-relaxed">
                            We have handled various game projects, from indie to AAA games, and different translation
                            fields.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200/60 hover:bg-white/80 transition-all">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-100/80 to-violet-200/80 rounded-xl flex items-center justify-center backdrop-blur-sm">
                          <Globe className="h-6 w-6 text-indigo-600" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 mb-2 text-lg">Millions of Words Translated</h3>
                          <p className="text-gray-600 leading-relaxed">
                            A total of millions word count, or character count for Japanese translation projects.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Gaming Visual */}
                <div className="relative">
                  <div className="relative z-10">
                    <div className="bg-gradient-to-br from-violet-100/50 to-purple-100/50 rounded-3xl p-8 lg:p-12 backdrop-blur-sm border border-violet-200/30">
                      <div className="text-center space-y-8">
                        <div className="w-24 h-24 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto shadow-2xl">
                          <div className="text-white text-3xl font-bold">🎮</div>
                        </div>

                        <div className="space-y-4">
                          <h3 className="text-2xl font-bold text-gray-900">Gaming Translation Specialists</h3>
                          <p className="text-gray-600 leading-relaxed">
                            Our team doesn't just translate games - we live and breathe gaming culture, ensuring
                            authentic localization that resonates with players.
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                          <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-violet-100/60">
                            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-600">
                              RPG
                            </div>
                            <div className="text-sm text-gray-600">Specialty</div>
                          </div>
                          <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-violet-100/60">
                            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-600">
                              AAA
                            </div>
                            <div className="text-sm text-gray-600">Experience</div>
                          </div>
                          <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-violet-100/60">
                            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-600">
                              Mobile
                            </div>
                            <div className="text-sm text-gray-600">Platform</div>
                          </div>
                          <div className="text-center p-4 bg-white/60 backdrop-blur-sm rounded-xl border border-violet-100/60">
                            <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-600">
                              Console
                            </div>
                            <div className="text-sm text-gray-600">Games</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-violet-400/20 to-purple-400/20 rounded-3xl blur-xl"></div>
                  <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-purple-400/20 to-indigo-400/20 rounded-3xl blur-xl"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 lg:py-32 relative bg-gradient-to-br from-rose-50/60 via-pink-50/40 to-purple-50/30 overflow-hidden">
          {/* Section Lighting */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 left-1/3 w-80 h-80 bg-gradient-to-r from-rose-200/15 to-pink-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-1/3 w-96 h-96 bg-gradient-to-l from-purple-200/15 to-pink-200/20 rounded-full blur-3xl"></div>
          </div>

          {/* 3D Objects */}
          <div
            className="absolute top-24 right-16 w-10 h-10 bg-gradient-to-br from-rose-400/25 to-pink-400/30 rounded-2xl animate-pulse shadow-xl"
            style={{ transform: "rotateX(45deg) rotateZ(30deg)" }}
          ></div>
          <div
            className="absolute bottom-24 left-16 w-6 h-12 bg-gradient-to-t from-pink-400/20 to-purple-400/25 rounded-full animate-bounce shadow-lg"
            style={{ animationDuration: "3.8s", transform: "rotateY(60deg)" }}
          ></div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="text-center space-y-4 mb-16">
                <Badge variant="outline" className="bg-white/80 backdrop-blur-sm border-gray-200/60">
                  Testimonials
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">What Our Clients Say</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <Card className="bg-white/70 backdrop-blur-sm shadow-sm border-gray-200/60 hover:bg-white/80 transition-all">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600 italic">
                      "Prompt follow up and good customer service. So far all experiences are good."
                    </p>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-100/80 to-blue-200/80 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <span className="font-semibold text-blue-600">M</span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Michelle</p>
                        <p className="text-sm text-gray-500">Vendor Manager</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/70 backdrop-blur-sm shadow-sm border-gray-200/60 hover:bg-white/80 transition-all">
                  <CardHeader className="pb-4">
                    <div className="flex items-center space-x-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-gray-600 italic">"Fast, friendly, cost-effective. Quick reply in chat."</p>
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-emerald-100/80 to-emerald-200/80 rounded-full flex items-center justify-center backdrop-blur-sm">
                        <span className="font-semibold text-emerald-600">D</span>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Dang Ha</p>
                        <p className="text-sm text-gray-500">Project Manager</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section
          id="team"
          className="py-20 lg:py-32 bg-gradient-to-br from-amber-50/60 via-orange-50/40 to-red-50/30 relative overflow-hidden"
        >
          {/* Section Lighting */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-10 left-1/4 w-96 h-96 bg-gradient-to-r from-amber-200/15 to-orange-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-gradient-to-l from-red-200/15 to-orange-200/20 rounded-full blur-3xl"></div>
          </div>

          {/* 3D Objects */}
          <div
            className="absolute top-28 right-20 w-14 h-10 bg-gradient-to-r from-amber-400/25 to-orange-400/30 rounded-2xl animate-pulse shadow-xl"
            style={{ transform: "rotateX(30deg) rotateY(-45deg)" }}
          ></div>
          <div
            className="absolute bottom-28 left-20 w-8 h-14 bg-gradient-to-t from-orange-400/20 to-red-400/25 rounded-full animate-bounce shadow-lg"
            style={{ animationDuration: "4.2s", transform: "rotateZ(20deg)" }}
          ></div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="text-center space-y-4 mb-16">
                <Badge variant="outline" className="bg-white/80 backdrop-blur-sm border-gray-200/60">
                  Our Team
                </Badge>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Meet the WordsPartner Team</h2>
                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                  Our experienced team of professionals dedicated to delivering exceptional translation services.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { name: "Agus Setiawan", role: "Vendor Manager", initial: "A", color: "blue" },
                  { name: "Astriadi Setrawandana", role: "Senior Project Manager", initial: "A", color: "green" },
                  { name: "Anton Kurniawan", role: "Senior Project Manager", initial: "A", color: "purple" },
                  { name: "Arlita Viany", role: "QA Specialist", initial: "A", color: "pink" },
                  { name: "Dian Sari", role: "Finance", initial: "D", color: "orange" },
                  { name: "Iwan Satria", role: "Linguist Lead - Japanese", initial: "I", color: "indigo" },
                  { name: "Damarezky", role: "Linguist Lead - English", initial: "D", color: "red" },
                  { name: "Juan Christie", role: "Game Tester", initial: "J", color: "teal" },
                ].map((member, index) => (
                  <Card
                    key={index}
                    className="text-center bg-white/70 backdrop-blur-sm shadow-sm hover:shadow-md transition-all hover:bg-white/80 border-gray-200/60"
                  >
                    <CardHeader className="pb-4">
                      <div
                        className={`mx-auto w-16 h-16 bg-gradient-to-br from-${member.color}-100/80 to-${member.color}-200/80 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm`}
                      >
                        <span className={`text-xl font-bold text-${member.color}-600`}>{member.initial}</span>
                      </div>
                      <CardTitle className="text-lg">{member.name}</CardTitle>
                      <CardDescription className="text-sm">{member.role}</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="py-20 lg:py-32 relative bg-gradient-to-br from-teal-50/60 via-emerald-50/40 to-green-50/30 overflow-hidden"
        >
          {/* Section Lighting */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-20 left-1/3 w-80 h-80 bg-gradient-to-r from-teal-200/15 to-emerald-200/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-1/3 w-96 h-96 bg-gradient-to-l from-green-200/15 to-emerald-200/20 rounded-full blur-3xl"></div>
          </div>

          {/* 3D Objects */}
          <div
            className="absolute top-32 right-24 w-12 h-16 bg-gradient-to-t from-teal-400/25 to-emerald-400/30 rounded-3xl animate-pulse shadow-xl"
            style={{ transform: "rotateX(60deg) rotateZ(-25deg)" }}
          ></div>
          <div
            className="absolute bottom-32 left-24 w-10 h-10 bg-gradient-to-br from-emerald-400/20 to-green-400/25 rounded-2xl animate-bounce shadow-lg"
            style={{ animationDuration: "3.6s", transform: "rotateY(-30deg)" }}
          ></div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-16">
                <div className="space-y-8">
                  <div className="space-y-6">
                    <Badge variant="outline" className="bg-white/80 backdrop-blur-sm border-gray-200/60">
                      Get In Touch
                    </Badge>
                    <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 leading-tight">
                      Ready to Start Your
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-600 block">
                        Project?
                      </span>
                    </h2>
                    <p className="text-xl text-gray-600 leading-relaxed">
                      Contact us today for consultation and orders. We're here to help you expand your business to
                      Indonesian markets with our professional translation services.
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="group p-4 bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200/60 hover:bg-white/80 hover:shadow-md transition-all duration-300">
                      <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-blue-100/80 to-blue-200/80 rounded-xl flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                          <Globe className="h-7 w-7 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-lg">Website</p>
                          <p className="text-gray-600 font-medium">wordspartner.com</p>
                        </div>
                      </div>
                    </div>

                    <div className="group p-4 bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200/60 hover:bg-white/80 hover:shadow-md transition-all duration-300">
                      <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-emerald-100/80 to-emerald-200/80 rounded-xl flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                          <MapPin className="h-7 w-7 text-emerald-600" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-lg">Location</p>
                          <p className="text-gray-600 font-medium">Yogyakarta, Indonesia</p>
                          <p className="text-sm text-gray-500">The Education City</p>
                        </div>
                      </div>
                    </div>

                    <div className="group p-4 bg-white/70 backdrop-blur-sm rounded-xl border border-gray-200/60 hover:bg-white/80 hover:shadow-md transition-all duration-300">
                      <div className="flex items-start space-x-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-purple-100/80 to-purple-200/80 rounded-xl flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300">
                          <Mail className="h-7 w-7 text-purple-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-gray-900 text-lg mb-2">Email</p>
                          <div className="space-y-2">
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                              <p className="text-gray-600 font-medium">info@wordspartner.com</p>
                            </div>
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                              <p className="text-gray-600 font-medium">agus.setiawan@wordspartner.com</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-gradient-to-br from-teal-50/80 to-emerald-50/80 rounded-2xl backdrop-blur-sm border border-teal-100/60">
                    <h3 className="font-bold text-gray-900 mb-4 text-lg">Why Choose WordsPartner?</h3>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {[
                        { icon: Award, text: "6+ years of industry experience" },
                        { icon: Users, text: "Specialized in gaming content" },
                        { icon: CheckCircle, text: "TEP quality assurance process" },
                        { icon: Shield, text: "Zero leaks policy" },
                      ].map((item, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-teal-100/80 to-emerald-200/80 rounded-lg flex items-center justify-center">
                            <item.icon className="h-4 w-4 text-teal-600" />
                          </div>
                          <span className="text-gray-700 font-medium text-sm">{item.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <Card className="shadow-xl bg-white/90 backdrop-blur-sm border-gray-200/60 hover:shadow-2xl transition-all duration-300">
                  <CardHeader className="pb-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
                        <Mail className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-gray-900">Contact Us for Orders</CardTitle>
                        <CardDescription className="text-gray-600">
                          Fill out the form below or contact us directly via WhatsApp for your order.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Name *</label>
                        <Input
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          className="h-12 bg-white/90 backdrop-blur-sm border-gray-200/60 focus:border-teal-400 focus:ring-teal-400/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Email *</label>
                        <Input
                          type="email"
                          placeholder="your@email.com"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className="h-12 bg-white/90 backdrop-blur-sm border-gray-200/60 focus:border-teal-400 focus:ring-teal-400/20"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Company</label>
                      <Input
                        placeholder="Your company name"
                        value={formData.company}
                        onChange={(e) => handleInputChange('company', e.target.value)}
                        className="h-12 bg-white/90 backdrop-blur-sm border-gray-200/60 focus:border-teal-400 focus:ring-teal-400/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Project Type *</label>
                      <Input
                        placeholder="e.g., Game translation, Technical document, Website localization"
                        value={formData.projectType}
                        onChange={(e) => handleInputChange('projectType', e.target.value)}
                        className="h-12 bg-white/90 backdrop-blur-sm border-gray-200/60 focus:border-teal-400 focus:ring-teal-400/20"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Project Details *</label>
                      <Textarea
                        placeholder="Tell us about your project: word count, timeline, source language, target language, special requirements, etc."
                        value={formData.projectDetails}
                        onChange={(e) => handleInputChange('projectDetails', e.target.value)}
                        className="min-h-[140px] resize-none bg-white/90 backdrop-blur-sm border-gray-200/60 focus:border-teal-400 focus:ring-teal-400/20"
                      />
                    </div>

                    <div className="bg-gradient-to-r from-teal-50/80 to-emerald-50/80 p-4 rounded-xl border border-teal-100/60">
                      <div className="flex items-start space-x-3">
                        <CheckCircle className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                        <div className="text-sm text-gray-600">
                          <p className="font-medium text-gray-700 mb-1">What happens next?</p>
                          <p>
                            We'll review your project details and send you a detailed proposal within 24 hours, including
                            timeline and pricing, or you can contact us directly via WhatsApp.
                          </p>
                        </div>
                      </div>
                    </div>

                    <Button 
                      className="w-full h-14 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 text-lg font-semibold"
                      onClick={handleSubmitToWhatsApp}
                    >
                      Send Order Details to WhatsApp
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 text-white py-16 relative overflow-hidden">
        {/* Footer Lighting */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-80 h-80 bg-gradient-to-r from-blue-600/10 to-indigo-600/15 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-l from-purple-600/10 to-blue-600/15 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-white-800 to-blue-100 rounded-lg shadow-lg">
                    <Image src="/logo.png" alt="WordsPartner Logo" width={24} height={24} className="object-contain" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">WordsPartner</h3>
                    <p className="text-sm text-gray-400">Your Reliable Partner</p>
                  </div>
                </div>
                <p className="text-gray-400 leading-relaxed">
                  Professional translation services since 2017, specializing in gaming content and technical documents.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-lg">Services</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="hover:text-white transition-colors cursor-pointer">Game Translation</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Technical Documents</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Business Communications</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Localization Services</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-lg">Languages</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="hover:text-white transition-colors cursor-pointer">English to Indonesian</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Japanese to Indonesian</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Quality Assurance</li>
                  <li className="hover:text-white transition-colors cursor-pointer">Cultural Adaptation</li>
                </ul>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-lg">Contact</h4>
                <ul className="space-y-2 text-gray-400">
                  <li>Yogyakarta, Indonesia</li>
                  <li>wordspartner.com</li>
                  <li>info@wordspartner.com</li>
                  <li>agus.setiawan@wordspartner.com</li>
                </ul>
              </div>
            </div>

            <div className="pt-8 border-t border-gray-700">
              <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                <p className="text-gray-400 text-sm">© 2024 WordsPartner. All rights reserved.</p>
                <p className="text-gray-400 text-sm">Professional Translation Services • Since 2017</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ProjectsCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const projectsData = [
    {
      year: "2023",
      title: "Latest Projects",
      bgColor: "from-blue-500 to-blue-600",
      textColor: "text-white",
      projects: [
        { lang: "EN-ID", project: "Mobile JRPG", words: "850K Words" },
        { lang: "EN-ID", project: "Mobile JRPG From a Well-Known Franchise", words: "200K Words" },
        { lang: "EN-ID", project: "An AFK RPG Game", words: "300K Words" },
      ],
    },
    {
      year: "2022",
      title: "Major Releases",
      bgColor: "from-white/80 to-gray-50/80",
      textColor: "text-gray-900",
      projects: [
        { lang: "EN-ID", project: "A Rougelike Action Game For a Console", words: "90K Words" },
        { lang: "EN-ID", project: "A Supernatural Thriller Game", words: "123K Words" },
        { lang: "EN-ID", project: "A Supernatural Thriller Game", words: "162K Words" },
        { lang: "EN-ID", project: "Space Mobile RPG Game", words: "140K Words" },
        { lang: "EN-ID", project: "Real Time Combat", words: "100K Words" },
        { lang: "EN-ID", project: "An Open-World RPG Game", words: "121K Words" },
        { lang: "EN-ID", project: "Zombie Survival RPG", words: "25K Words" },
        { lang: "EN-ID", project: "A 4x Strategy MMO", words: "30K Words" },
        { lang: "EN-ID", project: "A RTS Game", words: "33K Words" },
      ],
    },
    {
      year: "2020",
      title: "Foundation Projects",
      bgColor: "from-white/80 to-gray-50/80",
      textColor: "text-gray-900",
      projects: [
        { lang: "EN-ID", project: "An Action Game For a Console", words: "600K Words" },
        { lang: "JP-ID", project: "A Japanese Puzzle Mobage", words: "400K Characters" },
        { lang: "JP-ID", project: "Daily Conversation", words: "4M Characters" },
        { lang: "JP-ID", project: "A Manual for Printer Company", words: "50K Characters" },
        { lang: "JP-ID", project: "A Brochure for Foreign Tourist", words: "50K Characters" },
      ],
    },
  ]

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % projectsData.length)
    }, 4000) // Change slide every 4 seconds

    return () => clearInterval(interval)
  }, [isAutoPlaying, projectsData.length])

  const handleSlideChange = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false) // Stop auto-play when user manually changes
    setTimeout(() => setIsAutoPlaying(true), 8000) // Resume after 8 seconds
  }

  const currentProject = projectsData[currentSlide]

  return (
    <div className="space-y-6">
      {/* Year Indicators */}
      <div className="flex items-center justify-center space-x-4">
        {projectsData.map((project, index) => (
          <button
            key={project.year}
            onClick={() => handleSlideChange(index)}
            className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              currentSlide === index
                ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg scale-110"
                : "bg-white/70 backdrop-blur-sm text-gray-600 hover:bg-white/90 border border-gray-200/60"
            }`}
          >
            {project.year}
          </button>
        ))}
      </div>

      {/* Animated Card Container */}
      <div
        className="relative overflow-hidden rounded-3xl shadow-2xl"
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
      >
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {projectsData.map((yearData, yearIndex) => (
            <div
              key={yearData.year}
              className={`w-full flex-shrink-0 bg-gradient-to-r ${yearData.bgColor} backdrop-blur-sm p-8 min-h-[500px]`}
            >
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <h3 className={`text-4xl font-bold ${yearData.textColor}`}>{yearData.year}</h3>
                  <Badge
                    className={`${
                      yearData.year === "2023"
                        ? "bg-white/20 text-white border-white/30"
                        : "bg-gray-100/80 text-gray-700 border-gray-200/60"
                    }`}
                  >
                    {yearData.title}
                  </Badge>
                </div>

                {/* Projects List */}
                <div className="space-y-3 max-h-80 overflow-y-auto custom-scrollbar">
                  {yearData.projects.map((item, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between py-3 px-4 rounded-xl transition-all duration-300 hover:scale-[1.02] ${
                        yearData.year === "2023"
                          ? "border-b border-white/20 last:border-b-0 hover:bg-white/10"
                          : "border border-gray-100/60 bg-white/50 hover:bg-white/70 hover:shadow-sm"
                      }`}
                      style={{
                        animationDelay: `${index * 0.1}s`,
                        animation: currentSlide === yearIndex ? "slideInUp 0.6s ease-out forwards" : "none",
                      }}
                    >
                      <div className="flex items-center space-x-4">
                        <Badge
                          variant="outline"
                          className={`text-xs ${
                            yearData.year === "2023"
                              ? "bg-white/20 text-white border-white/30"
                              : item.lang === "EN-ID"
                                ? "bg-blue-50/80 text-blue-700 border-blue-200/60"
                                : "bg-emerald-50/80 text-emerald-700 border-emerald-200/60"
                          }`}
                        >
                          {item.lang}
                        </Badge>
                        <span className={`font-medium ${yearData.year === "2023" ? "text-white" : "text-gray-700"}`}>
                          {item.project}
                        </span>
                      </div>
                      <span className={`font-semibold ${yearData.year === "2023" ? "text-white/90" : "text-gray-600"}`}>
                        {item.words}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div className="mt-6">
                  <div
                    className={`w-full h-1 rounded-full ${yearData.year === "2023" ? "bg-white/20" : "bg-gray-200/60"}`}
                  >
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        yearData.year === "2023" ? "bg-white/60" : "bg-blue-500/60"
                      }`}
                      style={{
                        width: currentSlide === yearIndex ? "100%" : "0%",
                        transition: currentSlide === yearIndex ? "width 4s linear" : "width 0.3s ease",
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="flex items-center justify-center space-x-3">
        {projectsData.map((_, index) => (
          <button
            key={index}
            onClick={() => handleSlideChange(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide === index ? "bg-blue-600 scale-125" : "bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* Auto-play Indicator */}
      <div className="text-center">
        <div
          className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm ${
            isAutoPlaying
              ? "bg-green-50/80 text-green-700 border border-green-200/60"
              : "bg-gray-50/80 text-gray-600 border border-gray-200/60"
          } backdrop-blur-sm transition-all duration-300`}
        >
          <div className={`w-2 h-2 rounded-full ${isAutoPlaying ? "bg-green-500 animate-pulse" : "bg-gray-400"}`}></div>
          <span>{isAutoPlaying ? "Auto-playing" : "Paused"}</span>
        </div>
      </div>
    </div>
  )
}

// Add custom CSS for animations and scrollbar
const customStyles = `
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .custom-scrollbar::-webkit-scrollbar {
    width: 4px;
  }

  .custom-scrollbar::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 2px;
  }

  .custom-scrollbar::-webkit-scrollbar-thumb {
    background: rgba(255, 255, 255, 0.3);
    border-radius: 2px;
  }

  .custom-scrollbar::-webkit-scrollbar-thumb:hover {
    background: rgba(255, 255, 255, 0.5);
  }
`

// Custom styles component to avoid hydration issues
function CustomStyles() {
  useEffect(() => {
    const styleElement = document.createElement('style')
    styleElement.textContent = customStyles
    document.head.appendChild(styleElement)
    
    return () => {
      // Cleanup function to remove the style element when component unmounts
      if (document.head.contains(styleElement)) {
        document.head.removeChild(styleElement)
      }
    }
  }, [])
  
  return null
}
