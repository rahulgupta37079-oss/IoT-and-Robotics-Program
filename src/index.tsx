import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

// Serve static files from public directory
app.use('/static/*', serveStatic({ root: './public' }))

// Main landing page
app.get('/', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>IoT & Robotics Internship | PassionBots – Batch 10 Nov</title>
        <meta name="description" content="Join a 2-month hands-on IoT & Robotics internship by PassionBots. Hardware kit included, live expert sessions, industrial mentors, dual certificates. Enroll now!">
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
        <link href="/static/style.css" rel="stylesheet">
        <script>
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'passion-black': '#000000',
                  'passion-yellow': '#FFD700',
                  'passion-gold': '#FDB913',
                  'passion-dark': '#1a1a1a',
                  'passion-gray': '#2a2a2a',
                }
              }
            }
          }
        </script>
    </head>
    <body class="bg-white font-sans">
        <!-- Hero Section -->
        <section id="hero" class="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
            <!-- Animated Background -->
            <div class="absolute inset-0 overflow-hidden opacity-20">
                <div class="tech-grid"></div>
                <div class="gradient-overlay"></div>
            </div>
            
            <div class="container mx-auto px-4 py-20 relative z-10">
                <div class="max-w-7xl mx-auto">
                    <!-- Logo -->
                    <div class="text-center mb-12 animate-fade-in">
                        <h1 class="text-5xl md:text-6xl font-black text-white mb-2 tracking-tight">
                            Passion<span class="text-passion-yellow">Bots</span>
                        </h1>
                        <div class="w-32 h-1 bg-passion-yellow mx-auto mt-4"></div>
                    </div>
                    
                    <!-- Main Content -->
                    <div class="grid lg:grid-cols-2 gap-16 items-center">
                        <!-- Left Column: Text -->
                        <div class="text-white space-y-8 animate-slide-in-left">
                            <div class="inline-flex items-center bg-passion-yellow/10 border-2 border-passion-yellow px-6 py-3 rounded-full text-passion-yellow font-bold text-sm uppercase tracking-wide">
                                <i class="fas fa-bolt mr-2"></i>Batch Starts 10th November
                            </div>
                            
                            <h2 class="text-5xl md:text-7xl font-black leading-tight">
                                🚀 IoT & Robotics Internship<br/>
                                <span class="text-passion-yellow">– Batch Starts 10th November!</span>
                            </h2>
                            
                            <p class="text-xl md:text-2xl text-gray-300 font-light leading-relaxed">
                                2-Month Internship | Live Sessions | Industrial Mentorship | Hardware Kit Included
                            </p>
                            
                            <!-- Key Highlights Grid -->
                            <div class="grid grid-cols-2 gap-6 py-8">
                                <div class="bg-passion-dark border-2 border-passion-yellow/20 p-6 rounded-xl hover:border-passion-yellow transition-all duration-300 group">
                                    <i class="fas fa-certificate text-passion-yellow text-4xl mb-4 group-hover:scale-110 transition-transform"></i>
                                    <div class="font-black text-3xl text-white mb-1">2</div>
                                    <div class="text-sm text-gray-400 uppercase tracking-wide">Certificates</div>
                                </div>
                                
                                <div class="bg-passion-dark border-2 border-passion-yellow/20 p-6 rounded-xl hover:border-passion-yellow transition-all duration-300 group">
                                    <i class="fas fa-box-open text-passion-yellow text-4xl mb-4 group-hover:scale-110 transition-transform"></i>
                                    <div class="font-black text-3xl text-white mb-1">Hardware Kit</div>
                                    <div class="text-sm text-gray-400 uppercase tracking-wide">Delivered Free</div>
                                </div>
                                
                                <div class="bg-passion-dark border-2 border-passion-yellow/20 p-6 rounded-xl hover:border-passion-yellow transition-all duration-300 group">
                                    <i class="fas fa-video text-passion-yellow text-4xl mb-4 group-hover:scale-110 transition-transform"></i>
                                    <div class="font-black text-3xl text-white mb-1">Live</div>
                                    <div class="text-sm text-gray-400 uppercase tracking-wide">Expert Sessions</div>
                                </div>
                                
                                <div class="bg-passion-dark border-2 border-passion-yellow/20 p-6 rounded-xl hover:border-passion-yellow transition-all duration-300 group">
                                    <i class="fas fa-industry text-passion-yellow text-4xl mb-4 group-hover:scale-110 transition-transform"></i>
                                    <div class="font-black text-3xl text-white mb-1">Industrial</div>
                                    <div class="text-sm text-gray-400 uppercase tracking-wide">Mentorship</div>
                                </div>
                            </div>
                            
                            <!-- CTA Buttons -->
                            <div class="flex flex-col sm:flex-row gap-4 pt-4">
                                <a href="#enroll" class="group relative bg-passion-yellow hover:bg-yellow-400 text-black font-black py-5 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-passion-yellow/50 text-center overflow-hidden">
                                    <span class="relative z-10 flex items-center justify-center">
                                        <i class="fas fa-rocket mr-3"></i>ENROLL NOW
                                    </span>
                                    <div class="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                                </a>
                                <a href="#about" class="bg-transparent border-3 border-passion-yellow text-passion-yellow hover:bg-passion-yellow hover:text-black font-black py-5 px-10 rounded-full text-lg transition-all duration-300 text-center">
                                    <i class="fas fa-info-circle mr-3"></i>LEARN MORE
                                </a>
                            </div>
                        </div>
                        
                        <!-- Right Column: Image -->
                        <div class="relative animate-slide-in-right">
                            <div class="relative z-10 rounded-2xl overflow-hidden border-4 border-passion-yellow shadow-2xl shadow-passion-yellow/30">
                                <img src="https://page.gensparksite.com/v1/base64_upload/10d41da9922ad9e95435c5d0ead88ab5" alt="Robot" class="w-full h-auto" />
                            </div>
                            <!-- Decorative Elements -->
                            <div class="absolute -top-8 -right-8 w-32 h-32 bg-passion-yellow rounded-full blur-3xl opacity-50 animate-pulse"></div>
                            <div class="absolute -bottom-8 -left-8 w-40 h-40 bg-passion-yellow rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
                            
                            <!-- Floating Badge -->
                            <div class="absolute -top-6 -left-6 bg-black border-3 border-passion-yellow text-passion-yellow px-8 py-4 rounded-2xl font-black shadow-2xl animate-float transform rotate-3">
                                <div class="text-2xl">LIMITED</div>
                                <div class="text-sm uppercase tracking-wide">Seats Available</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Scroll Indicator -->
            <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <a href="#about" class="text-passion-yellow hover:text-white transition-colors">
                    <i class="fas fa-chevron-down text-4xl"></i>
                </a>
            </div>
        </section>

        <!-- Trusted Universities Section -->
        <section id="universities" class="py-20 bg-gradient-to-b from-white to-gray-50">
            <div class="container mx-auto px-4">
                <div class="max-w-7xl mx-auto">
                    <h2 class="text-4xl md:text-5xl font-black text-center mb-4 text-black">
                        🎓 Trusted by Students from
                    </h2>
                    <h3 class="text-3xl md:text-4xl font-black text-center mb-12 text-passion-yellow">
                        Top Universities
                    </h3>
                    
                    <!-- University Logo Carousel -->
                    <div class="relative overflow-hidden py-8">
                        <div class="university-carousel flex items-center justify-center gap-12 flex-wrap">
                            <!-- University 1: VIT -->
                            <div class="university-logo-item scroll-animate">
                                <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 border-2 border-transparent hover:border-passion-yellow">
                                    <div class="text-center">
                                        <div class="text-4xl font-black text-gray-700 mb-2">VIT</div>
                                        <div class="text-sm text-gray-500 font-semibold">VIT University</div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- University 2: BITS Pilani -->
                            <div class="university-logo-item scroll-animate" style="animation-delay: 0.1s">
                                <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 border-2 border-transparent hover:border-passion-yellow">
                                    <div class="text-center">
                                        <div class="text-4xl font-black text-gray-700 mb-2">BITS</div>
                                        <div class="text-sm text-gray-500 font-semibold">BITS Pilani</div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- University 3: SRM -->
                            <div class="university-logo-item scroll-animate" style="animation-delay: 0.2s">
                                <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 border-2 border-transparent hover:border-passion-yellow">
                                    <div class="text-center">
                                        <div class="text-4xl font-black text-gray-700 mb-2">SRM</div>
                                        <div class="text-sm text-gray-500 font-semibold">SRM University</div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- University 4: DY Patil -->
                            <div class="university-logo-item scroll-animate" style="animation-delay: 0.3s">
                                <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 border-2 border-transparent hover:border-passion-yellow">
                                    <div class="text-center">
                                        <div class="text-3xl font-black text-gray-700 mb-2">DY Patil</div>
                                        <div class="text-sm text-gray-500 font-semibold">DY Patil University</div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- University 5: Jadavpur -->
                            <div class="university-logo-item scroll-animate" style="animation-delay: 0.4s">
                                <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 border-2 border-transparent hover:border-passion-yellow">
                                    <div class="text-center">
                                        <div class="text-3xl font-black text-gray-700 mb-2">Jadavpur</div>
                                        <div class="text-sm text-gray-500 font-semibold">Jadavpur University</div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- University 6: Hansraj -->
                            <div class="university-logo-item scroll-animate" style="animation-delay: 0.5s">
                                <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 border-2 border-transparent hover:border-passion-yellow">
                                    <div class="text-center">
                                        <div class="text-3xl font-black text-gray-700 mb-2">Hansraj</div>
                                        <div class="text-sm text-gray-500 font-semibold">Hansraj College</div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- University 7: NIT -->
                            <div class="university-logo-item scroll-animate" style="animation-delay: 0.6s">
                                <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 border-2 border-transparent hover:border-passion-yellow">
                                    <div class="text-center">
                                        <div class="text-4xl font-black text-gray-700 mb-2">NIT</div>
                                        <div class="text-sm text-gray-500 font-semibold">NIT Network</div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- University 8: IIT -->
                            <div class="university-logo-item scroll-animate" style="animation-delay: 0.7s">
                                <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 border-2 border-transparent hover:border-passion-yellow">
                                    <div class="text-center">
                                        <div class="text-4xl font-black text-gray-700 mb-2">IIT</div>
                                        <div class="text-sm text-gray-500 font-semibold">IIT Network</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="text-center mt-12">
                        <p class="text-lg text-gray-600 font-medium">
                            Join <span class="text-passion-yellow font-black">1000+</span> students from premier institutions
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- About Section -->
        <section id="about" class="py-24 bg-white relative overflow-hidden">
            <div class="absolute inset-0 opacity-5">
                <div class="tech-grid"></div>
            </div>
            
            <div class="container mx-auto px-4 relative z-10">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-20 scroll-animate">
                        <div class="inline-block bg-passion-yellow px-6 py-2 rounded-full text-black font-black text-sm uppercase tracking-wide mb-6">
                            About The Program
                        </div>
                        <h2 class="text-5xl md:text-6xl font-black text-black mb-6 leading-tight">
                            Why Join the IoT & Robotics<br/>
                            <span class="text-passion-yellow">Internship at PassionBots?</span>
                        </h2>
                        <div class="w-32 h-2 bg-passion-yellow mx-auto"></div>
                    </div>
                    
                    <div class="grid lg:grid-cols-2 gap-16 items-center scroll-animate">
                        <div class="space-y-8">
                            <p class="text-xl text-gray-700 leading-relaxed font-light">
                                PassionBots brings you a <strong class="font-bold text-black">2-month, fully interactive IoT & Robotics internship</strong> designed for aspiring innovators. Learn from industry professionals, work on live projects, and receive hands-on hardware kits that make learning practical and exciting.
                            </p>
                            
                            <div class="bg-black text-white p-10 rounded-3xl border-4 border-passion-yellow shadow-2xl">
                                <h3 class="text-3xl font-black mb-8 text-passion-yellow">You'll Gain Real-World Experience In:</h3>
                                <div class="space-y-5">
                                    <div class="flex items-start group">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-lg font-medium">IoT device control and automation</span>
                                    </div>
                                    <div class="flex items-start group">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-lg font-medium">Robotics hardware integration</span>
                                    </div>
                                    <div class="flex items-start group">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-lg font-medium">Embedded systems programming</span>
                                    </div>
                                    <div class="flex items-start group">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-lg font-medium">Cloud-based IoT monitoring</span>
                                    </div>
                                    <div class="flex items-start group">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-lg font-medium">Real-world industrial project workflow</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-2 gap-6">
                            <div class="bg-black text-white p-8 rounded-3xl text-center border-4 border-passion-yellow transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-passion-yellow/30">
                                <i class="fas fa-users text-passion-yellow text-5xl mb-4"></i>
                                <div class="text-5xl font-black mb-2">500+</div>
                                <div class="text-sm uppercase tracking-wide text-gray-400">Students Trained</div>
                            </div>
                            <div class="bg-passion-yellow text-black p-8 rounded-3xl text-center border-4 border-black transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                                <i class="fas fa-project-diagram text-black text-5xl mb-4"></i>
                                <div class="text-5xl font-black mb-2">100+</div>
                                <div class="text-sm uppercase tracking-wide font-bold">Projects Built</div>
                            </div>
                            <div class="bg-passion-yellow text-black p-8 rounded-3xl text-center border-4 border-black transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                                <i class="fas fa-award text-black text-5xl mb-4"></i>
                                <div class="text-5xl font-black mb-2">95%</div>
                                <div class="text-sm uppercase tracking-wide font-bold">Satisfaction Rate</div>
                            </div>
                            <div class="bg-black text-white p-8 rounded-3xl text-center border-4 border-passion-yellow transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-passion-yellow/30">
                                <i class="fas fa-clock text-passion-yellow text-5xl mb-4"></i>
                                <div class="text-5xl font-black mb-2">2</div>
                                <div class="text-sm uppercase tracking-wide text-gray-400">Months Duration</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Benefits Section -->
        <section id="benefits" class="py-24 bg-black relative overflow-hidden">
            <div class="absolute inset-0 opacity-10">
                <div class="tech-grid"></div>
            </div>
            
            <div class="container mx-auto px-4 relative z-10">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-20">
                        <div class="inline-block bg-passion-yellow px-6 py-2 rounded-full text-black font-black text-sm uppercase tracking-wide mb-6">
                            Program Benefits
                        </div>
                        <h2 class="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                            What You'll Get
                        </h2>
                        <div class="w-32 h-2 bg-passion-yellow mx-auto mb-6"></div>
                        <p class="text-xl text-gray-400 font-light">Everything you need to become an IoT & Robotics expert</p>
                    </div>
                    
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <!-- Benefit Card 1 -->
                        <div class="group bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-10 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-passion-yellow/20">
                            <div class="w-20 h-20 bg-passion-yellow rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                <i class="fas fa-certificate text-black text-3xl"></i>
                            </div>
                            <h3 class="text-2xl font-black text-white mb-4">2 Certificates</h3>
                            <p class="text-gray-400 leading-relaxed">Internship & Skill certification to boost your career and stand out</p>
                        </div>
                        
                        <!-- Benefit Card 2 -->
                        <div class="group bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-10 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-passion-yellow/20">
                            <div class="w-20 h-20 bg-passion-yellow rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                <i class="fas fa-box-open text-black text-3xl"></i>
                            </div>
                            <h3 class="text-2xl font-black text-white mb-4">Hardware Kit</h3>
                            <p class="text-gray-400 leading-relaxed">Premium kit delivered directly to your home with all components included</p>
                        </div>
                        
                        <!-- Benefit Card 3 -->
                        <div class="group bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-10 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-passion-yellow/20">
                            <div class="w-20 h-20 bg-passion-yellow rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                <i class="fas fa-video text-black text-3xl"></i>
                            </div>
                            <h3 class="text-2xl font-black text-white mb-4">Live Expert Sessions</h3>
                            <p class="text-gray-400 leading-relaxed">Learn directly from industry mentors in real-time interactive sessions</p>
                        </div>
                        
                        <!-- Benefit Card 4 -->
                        <div class="group bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-10 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-passion-yellow/20">
                            <div class="w-20 h-20 bg-passion-yellow rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                <i class="fas fa-industry text-black text-3xl"></i>
                            </div>
                            <h3 class="text-2xl font-black text-white mb-4">Industrial Projects</h3>
                            <p class="text-gray-400 leading-relaxed">Build functional IoT-Robotics systems for real-world applications</p>
                        </div>
                        
                        <!-- Benefit Card 5 -->
                        <div class="group bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-10 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-passion-yellow/20">
                            <div class="w-20 h-20 bg-passion-yellow rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                <i class="fas fa-user-tie text-black text-3xl"></i>
                            </div>
                            <h3 class="text-2xl font-black text-white mb-4">Career Mentorship</h3>
                            <p class="text-gray-400 leading-relaxed">Personal guidance from top professionals in the robotics industry</p>
                        </div>
                        
                        <!-- Benefit Card 6 -->
                        <div class="group bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-10 rounded-3xl transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-passion-yellow/20">
                            <div class="w-20 h-20 bg-passion-yellow rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                                <i class="fas fa-users text-black text-3xl"></i>
                            </div>
                            <h3 class="text-2xl font-black text-white mb-4">Lifetime Community</h3>
                            <p class="text-gray-400 leading-relaxed">Stay connected with PassionBots innovators and alumni forever</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Detailed 8-Module Syllabus Section -->
        <section id="syllabus" class="py-24 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <div class="inline-block bg-passion-yellow px-6 py-2 rounded-full text-black font-black text-sm uppercase tracking-wide mb-6">
                            Complete Curriculum
                        </div>
                        <h2 class="text-5xl md:text-6xl font-black text-black mb-6 leading-tight">
                            8-Module <span class="text-passion-yellow">Detailed Syllabus</span>
                        </h2>
                        <div class="w-32 h-2 bg-passion-yellow mx-auto mb-6"></div>
                        <p class="text-xl text-gray-600 font-light">Master IoT & Robotics from fundamentals to advanced projects</p>
                    </div>
                    
                    <!-- Accordion Modules -->
                    <div class="space-y-4">
                        <!-- Module 1 -->
                        <div class="module-accordion bg-white rounded-2xl shadow-lg border-2 border-gray-200 hover:border-passion-yellow transition-all duration-300">
                            <button class="accordion-trigger w-full p-8 text-left flex items-center justify-between" onclick="toggleAccordion(event)">
                                <div class="flex items-center gap-6">
                                    <div class="w-16 h-16 bg-passion-yellow rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span class="text-black font-black text-2xl">1</span>
                                    </div>
                                    <div>
                                        <h3 class="text-2xl font-black text-black mb-2">Fundamentals of IoT & Robotics</h3>
                                        <p class="text-gray-600 text-sm">Building the foundation for smart systems</p>
                                    </div>
                                </div>
                                <i class="fas fa-chevron-down text-2xl text-passion-yellow transition-transform duration-300"></i>
                            </button>
                            <div class="accordion-content hidden p-8 pt-0">
                                <div class="pl-22 space-y-3">
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">What is IoT? What is a Robot? Understanding the ecosystem</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Real-world applications and industry use cases</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Introduction to sensors and embedded systems</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Overview of hardware-software integration</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Module 2 -->
                        <div class="module-accordion bg-white rounded-2xl shadow-lg border-2 border-gray-200 hover:border-passion-yellow transition-all duration-300">
                            <button class="accordion-trigger w-full p-8 text-left flex items-center justify-between" onclick="toggleAccordion(event)">
                                <div class="flex items-center gap-6">
                                    <div class="w-16 h-16 bg-passion-yellow rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span class="text-black font-black text-2xl">2</span>
                                    </div>
                                    <div>
                                        <h3 class="text-2xl font-black text-black mb-2">Microcontrollers & Arduino Platform</h3>
                                        <p class="text-gray-600 text-sm">Hands-on with the brain of robotics</p>
                                    </div>
                                </div>
                                <i class="fas fa-chevron-down text-2xl text-passion-yellow transition-transform duration-300"></i>
                            </button>
                            <div class="accordion-content hidden p-8 pt-0">
                                <div class="pl-22 space-y-3">
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Introduction to microcontrollers and their applications</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Arduino IDE setup and environment configuration</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">ATmega328 architecture and pin configuration</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Building your first hardware project: LED Blink & beyond</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Module 3 -->
                        <div class="module-accordion bg-white rounded-2xl shadow-lg border-2 border-gray-200 hover:border-passion-yellow transition-all duration-300">
                            <button class="accordion-trigger w-full p-8 text-left flex items-center justify-between" onclick="toggleAccordion(event)">
                                <div class="flex items-center gap-6">
                                    <div class="w-16 h-16 bg-passion-yellow rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span class="text-black font-black text-2xl">3</span>
                                    </div>
                                    <div>
                                        <h3 class="text-2xl font-black text-black mb-2">Programming & Communication Protocols</h3>
                                        <p class="text-gray-600 text-sm">Master the language of embedded systems</p>
                                    </div>
                                </div>
                                <i class="fas fa-chevron-down text-2xl text-passion-yellow transition-transform duration-300"></i>
                            </button>
                            <div class="accordion-content hidden p-8 pt-0">
                                <div class="pl-22 space-y-3">
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">C/C++ programming fundamentals for Arduino</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Digital and analog input/output operations</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">UART, SPI, and I2C communication protocols</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Bluetooth and WiFi connectivity basics</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Module 4 -->
                        <div class="module-accordion bg-white rounded-2xl shadow-lg border-2 border-gray-200 hover:border-passion-yellow transition-all duration-300">
                            <button class="accordion-trigger w-full p-8 text-left flex items-center justify-between" onclick="toggleAccordion(event)">
                                <div class="flex items-center gap-6">
                                    <div class="w-16 h-16 bg-passion-yellow rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span class="text-black font-black text-2xl">4</span>
                                    </div>
                                    <div>
                                        <h3 class="text-2xl font-black text-black mb-2">IoT Connectivity & Cloud Integration</h3>
                                        <p class="text-gray-600 text-sm">Connect devices to the Internet of Things</p>
                                    </div>
                                </div>
                                <i class="fas fa-chevron-down text-2xl text-passion-yellow transition-transform duration-300"></i>
                            </button>
                            <div class="accordion-content hidden p-8 pt-0">
                                <div class="pl-22 space-y-3">
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">WiFi, Bluetooth, and Zigbee wireless technologies</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">MQTT and HTTP protocols for IoT communication</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Sending sensor data to cloud platforms</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Home automation case study and practical implementation</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Module 5 -->
                        <div class="module-accordion bg-white rounded-2xl shadow-lg border-2 border-gray-200 hover:border-passion-yellow transition-all duration-300">
                            <button class="accordion-trigger w-full p-8 text-left flex items-center justify-between" onclick="toggleAccordion(event)">
                                <div class="flex items-center gap-6">
                                    <div class="w-16 h-16 bg-passion-yellow rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span class="text-black font-black text-2xl">5</span>
                                    </div>
                                    <div>
                                        <h3 class="text-2xl font-black text-black mb-2">Sensors, Actuators & Embedded Integration</h3>
                                        <p class="text-gray-600 text-sm">Build interactive robotic systems</p>
                                    </div>
                                </div>
                                <i class="fas fa-chevron-down text-2xl text-passion-yellow transition-transform duration-300"></i>
                            </button>
                            <div class="accordion-content hidden p-8 pt-0">
                                <div class="pl-22 space-y-3">
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Sensor types: temperature, proximity, IR, ultrasonic, and more</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Actuators: DC motors, servo motors, and stepper motors</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Microcontroller interfacing techniques</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">IoT-controlled robotics project development</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Module 6 -->
                        <div class="module-accordion bg-white rounded-2xl shadow-lg border-2 border-gray-200 hover:border-passion-yellow transition-all duration-300">
                            <button class="accordion-trigger w-full p-8 text-left flex items-center justify-between" onclick="toggleAccordion(event)">
                                <div class="flex items-center gap-6">
                                    <div class="w-16 h-16 bg-passion-yellow rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span class="text-black font-black text-2xl">6</span>
                                    </div>
                                    <div>
                                        <h3 class="text-2xl font-black text-black mb-2">Cloud Platforms & IoT System Design</h3>
                                        <p class="text-gray-600 text-sm">Scale your IoT solutions globally</p>
                                    </div>
                                </div>
                                <i class="fas fa-chevron-down text-2xl text-passion-yellow transition-transform duration-300"></i>
                            </button>
                            <div class="accordion-content hidden p-8 pt-0">
                                <div class="pl-22 space-y-3">
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">AWS IoT, Adafruit IO, and Google Cloud IoT basics</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Data acquisition, storage, and visualization techniques</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Edge computing vs cloud computing architecture</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Building real-time dashboards for IoT systems</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Module 7 -->
                        <div class="module-accordion bg-white rounded-2xl shadow-lg border-2 border-gray-200 hover:border-passion-yellow transition-all duration-300">
                            <button class="accordion-trigger w-full p-8 text-left flex items-center justify-between" onclick="toggleAccordion(event)">
                                <div class="flex items-center gap-6">
                                    <div class="w-16 h-16 bg-passion-yellow rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span class="text-black font-black text-2xl">7</span>
                                    </div>
                                    <div>
                                        <h3 class="text-2xl font-black text-black mb-2">Capstone Projects & Industrial Mentorship</h3>
                                        <p class="text-gray-600 text-sm">Build portfolio-worthy real-world projects</p>
                                    </div>
                                </div>
                                <i class="fas fa-chevron-down text-2xl text-passion-yellow transition-transform duration-300"></i>
                            </button>
                            <div class="accordion-content hidden p-8 pt-0">
                                <div class="pl-22 space-y-3">
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Design and plan a major IoT-Robotics project from scratch</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">One-on-one mentor guidance throughout development</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Testing, debugging, and deployment strategies</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Professional documentation and presentation skills</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Module 8 -->
                        <div class="module-accordion bg-white rounded-2xl shadow-lg border-2 border-gray-200 hover:border-passion-yellow transition-all duration-300">
                            <button class="accordion-trigger w-full p-8 text-left flex items-center justify-between" onclick="toggleAccordion(event)">
                                <div class="flex items-center gap-6">
                                    <div class="w-16 h-16 bg-passion-yellow rounded-xl flex items-center justify-center flex-shrink-0">
                                        <span class="text-black font-black text-2xl">8</span>
                                    </div>
                                    <div>
                                        <h3 class="text-2xl font-black text-black mb-2">Certification & Career Pathway</h3>
                                        <p class="text-gray-600 text-sm">Launch your IoT & Robotics career</p>
                                    </div>
                                </div>
                                <i class="fas fa-chevron-down text-2xl text-passion-yellow transition-transform duration-300"></i>
                            </button>
                            <div class="accordion-content hidden p-8 pt-0">
                                <div class="pl-22 space-y-3">
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Resume building and portfolio optimization workshop</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Dual certificates: Internship completion + Skill certification</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Career opportunities in IoT, robotics, and embedded systems</p>
                                    </div>
                                    <div class="flex items-start gap-3">
                                        <i class="fas fa-check-circle text-passion-yellow mt-1"></i>
                                        <p class="text-gray-700">Lifetime access to PassionBots alumni network</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Mentors Section -->
        <section id="mentors" class="py-24 bg-white relative overflow-hidden">
            <div class="absolute inset-0 opacity-5">
                <div class="tech-grid"></div>
            </div>
            
            <div class="container mx-auto px-4 relative z-10">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-20">
                        <div class="inline-block bg-passion-yellow px-6 py-2 rounded-full text-black font-black text-sm uppercase tracking-wide mb-6">
                            Expert Mentors
                        </div>
                        <h2 class="text-5xl md:text-6xl font-black text-black mb-6 leading-tight">
                            Learn From The Best
                        </h2>
                        <div class="w-32 h-2 bg-passion-yellow mx-auto mb-6"></div>
                        <p class="text-xl text-gray-700 max-w-3xl mx-auto font-light">
                            "We teach what we build. Learn from the minds behind India's fastest-growing robotics startup."
                        </p>
                    </div>
                    
                    <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <!-- Mentor Card 1 -->
                        <div class="bg-black border-4 border-passion-yellow rounded-3xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-passion-yellow/30">
                            <div class="p-10 text-center">
                                <div class="w-24 h-24 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <i class="fas fa-user-tie text-black text-4xl"></i>
                                </div>
                                <h3 class="text-2xl font-black text-white mb-2">Industrial IoT</h3>
                                <h4 class="text-xl font-black text-passion-yellow mb-4">Engineer</h4>
                                <p class="text-sm text-gray-400 mb-6 uppercase tracking-wide">10+ Years Experience</p>
                                <div class="flex flex-wrap justify-center gap-2">
                                    <span class="bg-passion-yellow/20 text-passion-yellow border border-passion-yellow px-4 py-2 rounded-full text-xs font-bold uppercase">IoT</span>
                                    <span class="bg-passion-yellow/20 text-passion-yellow border border-passion-yellow px-4 py-2 rounded-full text-xs font-bold uppercase">Cloud</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Mentor Card 2 -->
                        <div class="bg-black border-4 border-passion-yellow rounded-3xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-passion-yellow/30">
                            <div class="p-10 text-center">
                                <div class="w-24 h-24 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <i class="fas fa-robot text-black text-4xl"></i>
                                </div>
                                <h3 class="text-2xl font-black text-white mb-2">Robotics</h3>
                                <h4 class="text-xl font-black text-passion-yellow mb-4">Specialist</h4>
                                <p class="text-sm text-gray-400 mb-6 uppercase tracking-wide">Expert in Automation</p>
                                <div class="flex flex-wrap justify-center gap-2">
                                    <span class="bg-passion-yellow/20 text-passion-yellow border border-passion-yellow px-4 py-2 rounded-full text-xs font-bold uppercase">Robotics</span>
                                    <span class="bg-passion-yellow/20 text-passion-yellow border border-passion-yellow px-4 py-2 rounded-full text-xs font-bold uppercase">AI</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Mentor Card 3 -->
                        <div class="bg-black border-4 border-passion-yellow rounded-3xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-passion-yellow/30">
                            <div class="p-10 text-center">
                                <div class="w-24 h-24 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <i class="fas fa-microchip text-black text-4xl"></i>
                                </div>
                                <h3 class="text-2xl font-black text-white mb-2">Embedded Systems</h3>
                                <h4 class="text-xl font-black text-passion-yellow mb-4">Trainer</h4>
                                <p class="text-sm text-gray-400 mb-6 uppercase tracking-wide">Hardware Expert</p>
                                <div class="flex flex-wrap justify-center gap-2">
                                    <span class="bg-passion-yellow/20 text-passion-yellow border border-passion-yellow px-4 py-2 rounded-full text-xs font-bold uppercase">Arduino</span>
                                    <span class="bg-passion-yellow/20 text-passion-yellow border border-passion-yellow px-4 py-2 rounded-full text-xs font-bold uppercase">ESP32</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Mentor Card 4 -->
                        <div class="bg-black border-4 border-passion-yellow rounded-3xl overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:shadow-passion-yellow/30">
                            <div class="p-10 text-center">
                                <div class="w-24 h-24 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <i class="fas fa-crown text-black text-4xl"></i>
                                </div>
                                <h3 class="text-2xl font-black text-white mb-2">PassionBots</h3>
                                <h4 class="text-xl font-black text-passion-yellow mb-4">Founder</h4>
                                <p class="text-sm text-gray-400 mb-6 uppercase tracking-wide">Visionary Leader</p>
                                <div class="flex flex-wrap justify-center gap-2">
                                    <span class="bg-passion-yellow/20 text-passion-yellow border border-passion-yellow px-4 py-2 rounded-full text-xs font-bold uppercase">Strategy</span>
                                    <span class="bg-passion-yellow/20 text-passion-yellow border border-passion-yellow px-4 py-2 rounded-full text-xs font-bold uppercase">Innovation</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials Section -->
        <section id="testimonials" class="py-24 bg-black relative overflow-hidden">
            <div class="absolute inset-0 opacity-10">
                <div class="tech-grid"></div>
            </div>
            
            <div class="container mx-auto px-4 relative z-10">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-20">
                        <div class="inline-block bg-passion-yellow px-6 py-2 rounded-full text-black font-black text-sm uppercase tracking-wide mb-6">
                            Student Success Stories
                        </div>
                        <h2 class="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                            What Our Students Say
                        </h2>
                        <div class="w-32 h-2 bg-passion-yellow mx-auto mb-6"></div>
                        <p class="text-xl text-gray-400 font-light">Real feedback from real students who transformed their careers</p>
                    </div>
                    
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <!-- Testimonial 1 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Riya S.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"The sessions were so practical! The kit helped me actually build what I learned — I even made my own IoT-controlled car!"</p>
                        </div>
                        
                        <!-- Testimonial 2 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Arjun P.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"Best internship ever. Mentors really guided me one-on-one. Got my two certificates and a great project for my resume."</p>
                        </div>
                        
                        <!-- Testimonial 3 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Karan M.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"Never thought IoT could be this fun. The hardware kit was perfect and everything was explained in simple terms."</p>
                        </div>
                        
                        <!-- Testimonial 4 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Sneha T.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"I'm using the same project I built here as my final-year project! Totally worth it."</p>
                        </div>
                        
                        <!-- Testimonial 5 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Ritik G.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"The industrial mentor sessions were eye-opening. Learnt about real-world sensors and cloud IoT."</p>
                        </div>
                        
                        <!-- Testimonial 6 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Priya N.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"The PassionBots community is amazing — I got my doubts cleared even late at night!"</p>
                        </div>
                        
                        <!-- Testimonial 7 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Yash R.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"Two months of pure learning! Live projects, hardware, and full support from team PassionBots."</p>
                        </div>
                        
                        <!-- Testimonial 8 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Aarohi V.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"Loved the experience — from setup to coding, everything was hands-on and exciting."</p>
                        </div>
                        
                        <!-- Testimonial 9 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Abhishek S.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"This internship actually helped me crack my college robotics competition!"</p>
                        </div>
                        
                        <!-- Testimonial 10 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Rohit D.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"The IoT dashboard and mobile control part was mind-blowing. Thank you PassionBots!"</p>
                        </div>
                        
                        <!-- Testimonial 11 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Tanvi P.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"Getting the kit delivered at home and attending live sessions was super convenient."</p>
                        </div>
                        
                        <!-- Testimonial 12 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Manish K.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"This wasn't just theory — every session had real project implementation."</p>
                        </div>
                        
                        <!-- Testimonial 13 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Shivani L.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"The dual certificate made my resume stand out in campus placements."</p>
                        </div>
                        
                        <!-- Testimonial 14 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Aditi R.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"Totally beginner friendly — even if you're new to coding!"</p>
                        </div>
                        
                        <!-- Testimonial 15 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 hover:border-passion-yellow p-8 rounded-2xl transition-all duration-300 hover:shadow-xl hover:shadow-passion-yellow/20">
                            <div class="flex items-center mb-6">
                                <div class="w-14 h-14 bg-gradient-to-br from-passion-yellow to-yellow-600 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-black text-xl"></i>
                                </div>
                                <div>
                                    <div class="font-black text-white text-lg">Rohan T.</div>
                                    <div class="flex text-passion-yellow text-sm">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                            </div>
                            <p class="text-gray-300 italic leading-relaxed">"After this internship, I built my own Wi-Fi controlled robot car — all thanks to PassionBots!"</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- How to Join Section -->
        <section id="how-to-join" class="py-24 bg-white relative overflow-hidden">
            <div class="absolute inset-0 opacity-5">
                <div class="tech-grid"></div>
            </div>
            
            <div class="container mx-auto px-4 relative z-10">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-20">
                        <div class="inline-block bg-passion-yellow px-6 py-2 rounded-full text-black font-black text-sm uppercase tracking-wide mb-6">
                            Enrollment Process
                        </div>
                        <h2 class="text-5xl md:text-6xl font-black text-black mb-6 leading-tight">
                            How to Join
                        </h2>
                        <div class="w-32 h-2 bg-passion-yellow mx-auto mb-6"></div>
                        <p class="text-xl text-gray-700 font-light">4 Simple steps to start your journey</p>
                    </div>
                    
                    <div class="grid md:grid-cols-4 gap-8 mb-16">
                        <!-- Step 1 -->
                        <div class="text-center relative">
                            <div class="relative mb-8">
                                <div class="w-32 h-32 bg-black border-4 border-passion-yellow rounded-full flex flex-col items-center justify-center mx-auto shadow-2xl group hover:scale-110 transition-transform">
                                    <span class="text-passion-yellow text-5xl font-black">1</span>
                                </div>
                                <!-- Connector Arrow -->
                                <div class="hidden md:block absolute top-16 left-1/2 w-full flex items-center justify-center">
                                    <i class="fas fa-arrow-right text-passion-yellow text-4xl"></i>
                                </div>
                            </div>
                            <h3 class="text-2xl font-black text-black mb-3">Click Enroll</h3>
                            <p class="text-gray-600 font-light">Fill the registration form with your details</p>
                        </div>
                        
                        <!-- Step 2 -->
                        <div class="text-center relative">
                            <div class="relative mb-8">
                                <div class="w-32 h-32 bg-passion-yellow border-4 border-black rounded-full flex flex-col items-center justify-center mx-auto shadow-2xl group hover:scale-110 transition-transform">
                                    <span class="text-black text-5xl font-black">2</span>
                                </div>
                                <!-- Connector Arrow -->
                                <div class="hidden md:block absolute top-16 left-1/2 w-full flex items-center justify-center">
                                    <i class="fas fa-arrow-right text-passion-yellow text-4xl"></i>
                                </div>
                            </div>
                            <h3 class="text-2xl font-black text-black mb-3">Get Hardware Kit</h3>
                            <p class="text-gray-600 font-light">Delivered directly to your doorstep</p>
                        </div>
                        
                        <!-- Step 3 -->
                        <div class="text-center relative">
                            <div class="relative mb-8">
                                <div class="w-32 h-32 bg-black border-4 border-passion-yellow rounded-full flex flex-col items-center justify-center mx-auto shadow-2xl group hover:scale-110 transition-transform">
                                    <span class="text-passion-yellow text-5xl font-black">3</span>
                                </div>
                                <!-- Connector Arrow -->
                                <div class="hidden md:block absolute top-16 left-1/2 w-full flex items-center justify-center">
                                    <i class="fas fa-arrow-right text-passion-yellow text-4xl"></i>
                                </div>
                            </div>
                            <h3 class="text-2xl font-black text-black mb-3">Attend Sessions</h3>
                            <p class="text-gray-600 font-light">Learn from industry experts in real-time</p>
                        </div>
                        
                        <!-- Step 4 -->
                        <div class="text-center">
                            <div class="relative mb-8">
                                <div class="w-32 h-32 bg-passion-yellow border-4 border-black rounded-full flex flex-col items-center justify-center mx-auto shadow-2xl group hover:scale-110 transition-transform">
                                    <span class="text-black text-5xl font-black">4</span>
                                </div>
                            </div>
                            <h3 class="text-2xl font-black text-black mb-3">Get Certified</h3>
                            <p class="text-gray-600 font-light">Complete projects and earn certificates</p>
                        </div>
                    </div>
                    
                    <div class="text-center">
                        <a href="https://wa.me/919137361474?text=I%20want%20to%20join%20IoT%20and%20Robotics%20Internship" target="_blank" class="inline-flex items-center bg-green-600 hover:bg-green-700 text-white font-black py-6 px-12 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl">
                            <i class="fab fa-whatsapp mr-3 text-2xl"></i>Reserve My Seat on WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Pricing Section -->
        <section id="pricing" class="py-24 bg-black relative overflow-hidden">
            <div class="absolute inset-0 opacity-10">
                <div class="tech-grid"></div>
            </div>
            
            <div class="container mx-auto px-4 relative z-10">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-20">
                        <div class="inline-block bg-passion-yellow px-6 py-2 rounded-full text-black font-black text-sm uppercase tracking-wide mb-6">
                            Investment Plans
                        </div>
                        <h2 class="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                            Choose Your Path
                        </h2>
                        <div class="w-32 h-2 bg-passion-yellow mx-auto mb-6"></div>
                        <p class="text-xl text-gray-400 font-light max-w-3xl mx-auto">Select the program that best fits your learning style and budget</p>
                    </div>
                    
                    <div class="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
                        <!-- Premium Kit Program -->
                        <div class="relative group">
                            <div class="absolute -inset-1 bg-passion-yellow rounded-3xl blur opacity-25 group-hover:opacity-75 transition duration-300"></div>
                            <div class="relative bg-passion-dark border-4 border-passion-yellow p-10 rounded-3xl hover:shadow-2xl hover:shadow-passion-yellow/30 transition-all duration-300">
                                <!-- Popular Badge -->
                                <div class="absolute -top-5 left-1/2 transform -translate-x-1/2">
                                    <div class="bg-passion-yellow text-black px-6 py-2 rounded-full font-black text-sm uppercase tracking-wide shadow-xl">
                                        ⭐ Most Popular
                                    </div>
                                </div>
                                
                                <div class="text-center mt-8 mb-8">
                                    <div class="w-24 h-24 bg-passion-yellow rounded-full flex items-center justify-center mx-auto mb-6">
                                        <i class="fas fa-box-open text-black text-4xl"></i>
                                    </div>
                                    <h3 class="text-3xl font-black text-white mb-3">Premium Kit Program</h3>
                                    <p class="text-gray-400 text-lg mb-8">Complete Hands-On Learning Experience</p>
                                    
                                    <div class="mb-8">
                                        <div class="text-passion-yellow text-6xl font-black mb-2">₹14,999</div>
                                        <div class="text-gray-400 text-sm uppercase tracking-wide">One-Time Investment</div>
                                    </div>
                                </div>
                                
                                <div class="space-y-5 mb-8">
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Premium Hardware Kit Delivered Home</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Complete IoT & Robotics Components</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Live Expert-Led Sessions (2 Months)</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Hands-On Project Implementation</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Industrial Mentorship</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">2 Professional Certificates</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Lifetime Community Access</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Keep All Hardware Components Forever</span>
                                    </div>
                                </div>
                                
                                <a href="https://wa.me/919137361474?text=I%20want%20to%20enroll%20in%20Premium%20Kit%20Program%20(₹14,999)" target="_blank" class="block w-full bg-passion-yellow hover:bg-yellow-400 text-black font-black py-5 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-xl text-center">
                                    <i class="fas fa-rocket mr-2"></i>ENROLL IN PREMIUM
                                </a>
                            </div>
                        </div>
                        
                        <!-- Learning-Only Program -->
                        <div class="relative group">
                            <div class="relative bg-passion-dark border-4 border-passion-yellow/50 hover:border-passion-yellow p-10 rounded-3xl hover:shadow-2xl hover:shadow-passion-yellow/20 transition-all duration-300">
                                <div class="text-center mb-8">
                                    <div class="w-24 h-24 bg-white/10 border-3 border-passion-yellow rounded-full flex items-center justify-center mx-auto mb-6">
                                        <i class="fas fa-graduation-cap text-passion-yellow text-4xl"></i>
                                    </div>
                                    <h3 class="text-3xl font-black text-white mb-3">Learning-Only Program</h3>
                                    <p class="text-gray-400 text-lg mb-8">Digital Learning Experience</p>
                                    
                                    <div class="mb-8">
                                        <div class="text-passion-yellow text-6xl font-black mb-2">₹7,999</div>
                                        <div class="text-gray-400 text-sm uppercase tracking-wide">One-Time Investment</div>
                                        <div class="mt-3 inline-block bg-green-600/20 border border-green-500 text-green-400 px-4 py-2 rounded-full text-sm font-bold">
                                            <i class="fas fa-tag mr-2"></i>Save ₹7,000
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="bg-passion-yellow/10 border-2 border-passion-yellow/30 rounded-2xl p-6 mb-8">
                                    <h4 class="text-passion-yellow font-black text-lg mb-3 flex items-center">
                                        <i class="fas fa-info-circle mr-2"></i>About This Program
                                    </h4>
                                    <p class="text-gray-300 text-sm leading-relaxed mb-3">
                                        Perfect for students who <strong class="text-white">already have hardware components</strong> or want to focus on <strong class="text-white">theoretical & simulation-based learning</strong> first. 
                                    </p>
                                    <p class="text-gray-300 text-sm leading-relaxed">
                                        You'll learn all the same concepts through <strong class="text-white">virtual labs, simulations, and software tools</strong>. You can purchase hardware separately later if needed.
                                    </p>
                                </div>
                                
                                <div class="space-y-5 mb-8">
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Live Expert-Led Sessions (2 Months)</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Virtual Lab & Simulation Access</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Software Tools & Resources</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Digital Project Demonstrations</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Industrial Mentorship</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">2 Professional Certificates</span>
                                    </div>
                                    <div class="flex items-start">
                                        <div class="flex-shrink-0 w-8 h-8 bg-passion-yellow rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-check text-black font-bold"></i>
                                        </div>
                                        <span class="text-white text-lg font-medium">Lifetime Community Access</span>
                                    </div>
                                    <div class="flex items-start opacity-50">
                                        <div class="flex-shrink-0 w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center mr-4">
                                            <i class="fas fa-times text-white font-bold"></i>
                                        </div>
                                        <span class="text-gray-500 text-lg font-medium line-through">Physical Hardware Kit</span>
                                    </div>
                                </div>
                                
                                <a href="https://wa.me/919137361474?text=I%20want%20to%20enroll%20in%20Learning-Only%20Program%20(₹7,999)" target="_blank" class="block w-full bg-white hover:bg-gray-200 text-black font-black py-5 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-xl text-center">
                                    <i class="fas fa-graduation-cap mr-2"></i>ENROLL IN LEARNING-ONLY
                                </a>
                                
                                <p class="text-center text-gray-400 text-sm mt-6">
                                    <i class="fas fa-lightbulb text-passion-yellow mr-2"></i>Can upgrade to Premium Kit later
                                </p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Additional Info -->
                    <div class="mt-16 text-center">
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 rounded-2xl p-8 max-w-4xl mx-auto">
                            <h3 class="text-2xl font-black text-white mb-4">
                                <i class="fas fa-question-circle text-passion-yellow mr-2"></i>Not Sure Which Program to Choose?
                            </h3>
                            <p class="text-gray-300 text-lg leading-relaxed mb-6">
                                Contact our team for personalized guidance. We'll help you select the perfect program based on your learning goals, budget, and career aspirations.
                            </p>
                            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                                <a href="https://wa.me/919137361474?text=I%20need%20help%20choosing%20the%20right%20program" target="_blank" class="inline-flex items-center bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
                                    <i class="fab fa-whatsapp mr-2"></i>Chat With Us
                                </a>
                                <a href="tel:+919137361474" class="inline-flex items-center bg-passion-yellow hover:bg-yellow-400 text-black font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
                                    <i class="fas fa-phone mr-2"></i>Call +91 91373 61474
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- FAQ Section -->
        <section id="faq" class="py-24 bg-black relative overflow-hidden">
            <div class="absolute inset-0 opacity-10">
                <div class="tech-grid"></div>
            </div>
            
            <div class="container mx-auto px-4 relative z-10">
                <div class="max-w-5xl mx-auto">
                    <div class="text-center mb-20">
                        <div class="inline-block bg-passion-yellow px-6 py-2 rounded-full text-black font-black text-sm uppercase tracking-wide mb-6">
                            Got Questions?
                        </div>
                        <h2 class="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                            Frequently Asked Questions
                        </h2>
                        <div class="w-32 h-2 bg-passion-yellow mx-auto"></div>
                    </div>
                    
                    <div class="space-y-6">
                        <!-- FAQ 1 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 rounded-2xl overflow-hidden hover:border-passion-yellow transition-all duration-300">
                            <button class="faq-button w-full p-8 text-left flex items-center justify-between group" onclick="toggleFAQ(this)">
                                <span class="text-xl font-black text-white group-hover:text-passion-yellow transition-colors">Is this internship beginner-friendly?</span>
                                <i class="fas fa-chevron-down text-passion-yellow text-2xl transition-transform duration-300"></i>
                            </button>
                            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300">
                                <div class="p-8 pt-0 text-gray-300 text-lg leading-relaxed">
                                    Yes! The internship starts from basics and gradually progresses to advanced topics. No prior experience in IoT or Robotics is required. Our mentors guide you step-by-step through the entire learning process.
                                </div>
                            </div>
                        </div>
                        
                        <!-- FAQ 2 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 rounded-2xl overflow-hidden hover:border-passion-yellow transition-all duration-300">
                            <button class="faq-button w-full p-8 text-left flex items-center justify-between group" onclick="toggleFAQ(this)">
                                <span class="text-xl font-black text-white group-hover:text-passion-yellow transition-colors">Will I get certificates?</span>
                                <i class="fas fa-chevron-down text-passion-yellow text-2xl transition-transform duration-300"></i>
                            </button>
                            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300">
                                <div class="p-8 pt-0 text-gray-300 text-lg leading-relaxed">
                                    Yes, you will receive two official certificates - one for completing the internship and another for demonstrating specific technical skills. Both certificates are digitally signed and can be added to your resume and LinkedIn profile.
                                </div>
                            </div>
                        </div>
                        
                        <!-- FAQ 3 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 rounded-2xl overflow-hidden hover:border-passion-yellow transition-all duration-300">
                            <button class="faq-button w-full p-8 text-left flex items-center justify-between group" onclick="toggleFAQ(this)">
                                <span class="text-xl font-black text-white group-hover:text-passion-yellow transition-colors">Is the hardware kit included?</span>
                                <i class="fas fa-chevron-down text-passion-yellow text-2xl transition-transform duration-300"></i>
                            </button>
                            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300">
                                <div class="p-8 pt-0 text-gray-300 text-lg leading-relaxed">
                                    Absolutely! The hardware kit is included in your registration and will be delivered directly to your home after enrollment. The kit contains all essential components including sensors, microcontrollers, motors, and connectivity modules needed for hands-on projects.
                                </div>
                            </div>
                        </div>
                        
                        <!-- FAQ 4 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 rounded-2xl overflow-hidden hover:border-passion-yellow transition-all duration-300">
                            <button class="faq-button w-full p-8 text-left flex items-center justify-between group" onclick="toggleFAQ(this)">
                                <span class="text-xl font-black text-white group-hover:text-passion-yellow transition-colors">Are sessions live?</span>
                                <i class="fas fa-chevron-down text-passion-yellow text-2xl transition-transform duration-300"></i>
                            </button>
                            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300">
                                <div class="p-8 pt-0 text-gray-300 text-lg leading-relaxed">
                                    Yes! All sessions are conducted live with our expert mentors. This allows for real-time interaction, Q&A, and personalized guidance. Sessions are also recorded and made available to you for future reference, so you can learn at your own pace.
                                </div>
                            </div>
                        </div>
                        
                        <!-- FAQ 5 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 rounded-2xl overflow-hidden hover:border-passion-yellow transition-all duration-300">
                            <button class="faq-button w-full p-8 text-left flex items-center justify-between group" onclick="toggleFAQ(this)">
                                <span class="text-xl font-black text-white group-hover:text-passion-yellow transition-colors">What is the duration of the internship?</span>
                                <i class="fas fa-chevron-down text-passion-yellow text-2xl transition-transform duration-300"></i>
                            </button>
                            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300">
                                <div class="p-8 pt-0 text-gray-300 text-lg leading-relaxed">
                                    The internship runs for 2 months with live sessions scheduled multiple times per week. You can expect 3-4 hours of live sessions weekly, plus additional time for hands-on projects and assignments. The flexible schedule allows you to balance with your studies or other commitments.
                                </div>
                            </div>
                        </div>
                        
                        <!-- FAQ 6 -->
                        <div class="bg-passion-dark border-3 border-passion-yellow/30 rounded-2xl overflow-hidden hover:border-passion-yellow transition-all duration-300">
                            <button class="faq-button w-full p-8 text-left flex items-center justify-between group" onclick="toggleFAQ(this)">
                                <span class="text-xl font-black text-white group-hover:text-passion-yellow transition-colors">What will I learn in this internship?</span>
                                <i class="fas fa-chevron-down text-passion-yellow text-2xl transition-transform duration-300"></i>
                            </button>
                            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300">
                                <div class="p-8 pt-0 text-gray-300 text-lg leading-relaxed">
                                    You'll learn IoT device control, robotics hardware integration, embedded systems programming (Arduino, ESP32), sensor interfacing, cloud-based IoT monitoring, mobile app integration, and real-world industrial project workflows. By the end, you'll have built multiple functional IoT-Robotics systems.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Final CTA Section -->
        <section id="enroll" class="py-24 bg-passion-yellow relative overflow-hidden">
            <div class="absolute inset-0 opacity-10">
                <div class="tech-grid"></div>
            </div>
            
            <div class="container mx-auto px-4 relative z-10">
                <div class="max-w-5xl mx-auto text-center">
                    <div class="inline-flex items-center bg-black text-passion-yellow px-8 py-4 rounded-full font-black text-sm uppercase tracking-wide mb-8 animate-pulse">
                        <i class="fas fa-fire mr-3 text-xl"></i>LIMITED SEATS AVAILABLE
                    </div>
                    
                    <h2 class="text-5xl md:text-7xl font-black text-black mb-8 leading-tight">
                        Start Your IoT & Robotics<br/>Journey Today!
                    </h2>
                    
                    <p class="text-2xl text-black/80 mb-12 max-w-3xl mx-auto font-medium">
                        Learn, build, and innovate with PassionBots. Only limited seats available for the 10th November batch.
                    </p>
                    
                    <div class="flex flex-col sm:flex-row gap-6 justify-center mb-16">
                        <a href="https://www.passionbots.in" target="_blank" class="group relative bg-black hover:bg-passion-dark text-passion-yellow font-black py-6 px-12 rounded-full text-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl overflow-hidden">
                            <span class="relative z-10 flex items-center justify-center">
                                <i class="fas fa-rocket mr-3"></i>ENROLL NOW
                            </span>
                        </a>
                        <a href="https://wa.me/919137361474?text=I%20want%20to%20join%20IoT%20and%20Robotics%20Internship" target="_blank" class="bg-green-600 hover:bg-green-700 text-white font-black py-6 px-12 rounded-full text-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center justify-center">
                            <i class="fab fa-whatsapp mr-3"></i>WHATSAPP US
                        </a>
                    </div>
                    
                    <div class="grid md:grid-cols-3 gap-8">
                        <div class="bg-black text-white p-8 rounded-3xl border-4 border-black">
                            <i class="fas fa-calendar-alt text-passion-yellow text-4xl mb-4"></i>
                            <div class="font-black text-2xl mb-2">Starts 10th November</div>
                            <div class="text-sm uppercase tracking-wide text-gray-400">Don't miss the batch!</div>
                        </div>
                        <div class="bg-black text-white p-8 rounded-3xl border-4 border-black">
                            <i class="fas fa-users text-passion-yellow text-4xl mb-4"></i>
                            <div class="font-black text-2xl mb-2">Limited Seats</div>
                            <div class="text-sm uppercase tracking-wide text-gray-400">First come, first served</div>
                        </div>
                        <div class="bg-black text-white p-8 rounded-3xl border-4 border-black">
                            <i class="fas fa-trophy text-passion-yellow text-4xl mb-4"></i>
                            <div class="font-black text-2xl mb-2">2 Certificates</div>
                            <div class="text-sm uppercase tracking-wide text-gray-400">Boost your career</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-black text-white py-16 border-t-4 border-passion-yellow">
            <div class="container mx-auto px-4">
                <div class="max-w-7xl mx-auto">
                    <div class="grid md:grid-cols-4 gap-12 mb-12">
                        <div>
                            <h3 class="text-3xl font-black mb-4">Passion<span class="text-passion-yellow">Bots</span></h3>
                            <p class="text-gray-400 leading-relaxed">Building Future Engineers through IoT & Robotics Education</p>
                            <div class="w-20 h-1 bg-passion-yellow mt-4"></div>
                        </div>
                        <div>
                            <h4 class="font-black mb-6 text-passion-yellow text-lg uppercase tracking-wide">Quick Links</h4>
                            <ul class="space-y-3 text-gray-400">
                                <li><a href="#about" class="hover:text-passion-yellow transition-colors font-medium">About Program</a></li>
                                <li><a href="#benefits" class="hover:text-passion-yellow transition-colors font-medium">Benefits</a></li>
                                <li><a href="#mentors" class="hover:text-passion-yellow transition-colors font-medium">Mentors</a></li>
                                <li><a href="#testimonials" class="hover:text-passion-yellow transition-colors font-medium">Testimonials</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-black mb-6 text-passion-yellow text-lg uppercase tracking-wide">Contact</h4>
                            <ul class="space-y-3 text-gray-400">
                                <li class="flex items-start"><i class="fas fa-envelope text-passion-yellow mr-3 mt-1"></i><a href="mailto:sales@passionbots.in" class="hover:text-passion-yellow transition-colors">sales@passionbots.in</a></li>
                                <li class="flex items-start"><i class="fas fa-phone text-passion-yellow mr-3 mt-1"></i><a href="tel:+919137361474" class="hover:text-passion-yellow transition-colors">+91 91373 61474</a></li>
                                <li class="flex items-start"><i class="fas fa-globe text-passion-yellow mr-3 mt-1"></i><a href="https://www.passionbots.in" target="_blank" class="hover:text-passion-yellow transition-colors">www.passionbots.in</a></li>
                                <li class="flex items-start"><i class="fab fa-whatsapp text-passion-yellow mr-3 mt-1"></i><a href="https://wa.me/919137361474" target="_blank" class="hover:text-passion-yellow transition-colors">WhatsApp Support</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-black mb-6 text-passion-yellow text-lg uppercase tracking-wide">Follow Us</h4>
                            <div class="flex gap-4">
                                <a href="#" class="w-14 h-14 bg-passion-dark border-2 border-passion-yellow rounded-full flex items-center justify-center hover:bg-passion-yellow hover:text-black transition-all text-xl">
                                    <i class="fab fa-facebook"></i>
                                </a>
                                <a href="#" class="w-14 h-14 bg-passion-dark border-2 border-passion-yellow rounded-full flex items-center justify-center hover:bg-passion-yellow hover:text-black transition-all text-xl">
                                    <i class="fab fa-instagram"></i>
                                </a>
                                <a href="#" class="w-14 h-14 bg-passion-dark border-2 border-passion-yellow rounded-full flex items-center justify-center hover:bg-passion-yellow hover:text-black transition-all text-xl">
                                    <i class="fab fa-linkedin"></i>
                                </a>
                                <a href="#" class="w-14 h-14 bg-passion-dark border-2 border-passion-yellow rounded-full flex items-center justify-center hover:bg-passion-yellow hover:text-black transition-all text-xl">
                                    <i class="fab fa-youtube"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="border-t border-passion-yellow/30 pt-8 text-center">
                        <p class="text-gray-400 font-medium">&copy; 2024 PassionBots. All rights reserved. | <span class="text-passion-yellow font-bold">Building Future Engineers</span></p>
                    </div>
                </div>
            </div>
        </footer>

        <script src="/static/app.js"></script>
    </body>
    </html>
  `)
})

export default app
