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
        <title>PassionBots - IoT & Robotics Internship Program</title>
        <meta name="description" content="Join PassionBots IoT & Robotics Internship Program starting 10th November. 2 Months Duration with Live Sessions, Industrial Mentorship, and Certificates.">
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <link href="/static/style.css" rel="stylesheet">
        <script>
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'passion-blue': '#0a2540',
                  'passion-orange': '#ff6b35',
                  'passion-cyan': '#00d4ff',
                }
              }
            }
          }
        </script>
    </head>
    <body class="bg-gray-50">
        <!-- Hero Section -->
        <section id="hero" class="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-passion-blue via-blue-900 to-blue-950">
            <!-- Animated Background -->
            <div class="absolute inset-0 overflow-hidden">
                <div class="stars"></div>
                <div class="circuit-pattern"></div>
            </div>
            
            <div class="container mx-auto px-4 py-20 relative z-10">
                <div class="max-w-6xl mx-auto">
                    <!-- Logo -->
                    <div class="text-center mb-8 animate-fade-in">
                        <h1 class="text-4xl md:text-5xl font-bold text-white mb-2">
                            Passion<span class="text-passion-orange">Bots</span>
                        </h1>
                    </div>
                    
                    <!-- Main Content -->
                    <div class="grid md:grid-cols-2 gap-12 items-center">
                        <!-- Left Column: Text -->
                        <div class="text-white space-y-6 animate-slide-in-left">
                            <div class="inline-block bg-passion-orange/20 border border-passion-orange px-4 py-2 rounded-full text-passion-orange font-semibold text-sm">
                                <i class="fas fa-rocket mr-2"></i>Batch Starts 10th November
                            </div>
                            
                            <h2 class="text-4xl md:text-6xl font-bold leading-tight">
                                IoT & Robotics<br/>
                                <span class="text-passion-cyan">Internship Program</span>
                            </h2>
                            
                            <p class="text-xl text-gray-300">
                                Build, Code & Innovate with PassionBots in a 2-Month Hands-On Internship.
                            </p>
                            
                            <!-- Key Highlights -->
                            <div class="grid grid-cols-2 gap-4 py-6">
                                <div class="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
                                    <div class="flex items-center mb-2">
                                        <i class="fas fa-certificate text-passion-orange text-2xl mr-3"></i>
                                        <div>
                                            <div class="font-bold text-lg">2</div>
                                            <div class="text-sm text-gray-300">Certificates</div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
                                    <div class="flex items-center mb-2">
                                        <i class="fas fa-box text-passion-cyan text-2xl mr-3"></i>
                                        <div>
                                            <div class="font-bold text-lg">Hardware Kit</div>
                                            <div class="text-sm text-gray-300">Delivered to You</div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
                                    <div class="flex items-center mb-2">
                                        <i class="fas fa-video text-passion-orange text-2xl mr-3"></i>
                                        <div>
                                            <div class="font-bold text-lg">Live Sessions</div>
                                            <div class="text-sm text-gray-300">Expert-Led</div>
                                        </div>
                                    </div>
                                </div>
                                
                                <div class="bg-white/10 backdrop-blur-sm p-4 rounded-lg border border-white/20">
                                    <div class="flex items-center mb-2">
                                        <i class="fas fa-industry text-passion-cyan text-2xl mr-3"></i>
                                        <div>
                                            <div class="font-bold text-lg">Industrial</div>
                                            <div class="text-sm text-gray-300">Mentorship</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- CTA Button -->
                            <div class="flex flex-col sm:flex-row gap-4">
                                <a href="#enroll" class="bg-passion-orange hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl text-center">
                                    <i class="fas fa-rocket mr-2"></i>Enroll Now
                                </a>
                                <a href="#about" class="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 border border-white/30 text-center">
                                    <i class="fas fa-info-circle mr-2"></i>Learn More
                                </a>
                            </div>
                        </div>
                        
                        <!-- Right Column: Image -->
                        <div class="relative animate-slide-in-right">
                            <div class="relative z-10">
                                <img src="https://page.gensparksite.com/v1/base64_upload/10d41da9922ad9e95435c5d0ead88ab5" alt="Robot" class="w-full h-auto rounded-2xl shadow-2xl" />
                            </div>
                            <!-- Floating Elements -->
                            <div class="absolute -top-4 -right-4 bg-passion-orange text-white px-6 py-3 rounded-full font-bold shadow-lg animate-float">
                                Limited Seats!
                            </div>
                            <div class="absolute -bottom-4 -left-4 bg-passion-cyan text-passion-blue px-6 py-3 rounded-full font-bold shadow-lg animate-float-delayed">
                                2 Months Duration
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- Scroll Indicator -->
            <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <a href="#about" class="text-white">
                    <i class="fas fa-chevron-down text-3xl"></i>
                </a>
            </div>
        </section>

        <!-- About Section -->
        <section id="about" class="py-20 bg-white">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold text-passion-blue mb-4">
                            Why Join the IoT & Robotics Internship at PassionBots?
                        </h2>
                        <div class="w-24 h-1 bg-passion-orange mx-auto mb-6"></div>
                    </div>
                    
                    <div class="grid md:grid-cols-2 gap-12 items-center">
                        <div class="space-y-6">
                            <p class="text-lg text-gray-700 leading-relaxed">
                                PassionBots brings you a <strong class="text-passion-orange">2-month, fully interactive IoT & Robotics internship</strong> designed for aspiring innovators. Learn from industry professionals, work on live projects, and receive hands-on hardware kits that make learning practical and exciting.
                            </p>
                            
                            <div class="bg-gradient-to-br from-passion-blue to-blue-900 text-white p-8 rounded-2xl shadow-xl">
                                <h3 class="text-2xl font-bold mb-4">You'll gain real-world experience in:</h3>
                                <ul class="space-y-3">
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-passion-orange mr-3 mt-1"></i>
                                        <span>IoT device control and automation</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-passion-orange mr-3 mt-1"></i>
                                        <span>Robotics hardware integration</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-passion-orange mr-3 mt-1"></i>
                                        <span>Embedded systems programming</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-passion-orange mr-3 mt-1"></i>
                                        <span>Cloud-based IoT monitoring</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-passion-orange mr-3 mt-1"></i>
                                        <span>Real-world industrial project workflow</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        
                        <div class="grid grid-cols-2 gap-4">
                            <div class="bg-gradient-to-br from-orange-400 to-passion-orange text-white p-6 rounded-2xl text-center transform hover:scale-105 transition-all duration-300">
                                <i class="fas fa-users text-4xl mb-3"></i>
                                <div class="text-3xl font-bold">500+</div>
                                <div class="text-sm">Students Trained</div>
                            </div>
                            <div class="bg-gradient-to-br from-cyan-400 to-passion-cyan text-passion-blue p-6 rounded-2xl text-center transform hover:scale-105 transition-all duration-300">
                                <i class="fas fa-project-diagram text-4xl mb-3"></i>
                                <div class="text-3xl font-bold">100+</div>
                                <div class="text-sm">Projects Built</div>
                            </div>
                            <div class="bg-gradient-to-br from-blue-500 to-passion-blue text-white p-6 rounded-2xl text-center transform hover:scale-105 transition-all duration-300">
                                <i class="fas fa-award text-4xl mb-3"></i>
                                <div class="text-3xl font-bold">95%</div>
                                <div class="text-sm">Satisfaction Rate</div>
                            </div>
                            <div class="bg-gradient-to-br from-purple-500 to-purple-700 text-white p-6 rounded-2xl text-center transform hover:scale-105 transition-all duration-300">
                                <i class="fas fa-clock text-4xl mb-3"></i>
                                <div class="text-3xl font-bold">2</div>
                                <div class="text-sm">Months Duration</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- What You'll Get Section -->
        <section id="benefits" class="py-20 bg-gray-50">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold text-passion-blue mb-4">
                            What You'll Get
                        </h2>
                        <div class="w-24 h-1 bg-passion-orange mx-auto mb-6"></div>
                        <p class="text-xl text-gray-600">Everything you need to become an IoT & Robotics expert</p>
                    </div>
                    
                    <div class="grid md:grid-cols-3 gap-8">
                        <!-- Benefit Card 1 -->
                        <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-passion-orange">
                            <div class="w-16 h-16 bg-gradient-to-br from-orange-400 to-passion-orange rounded-full flex items-center justify-center mb-6">
                                <i class="fas fa-certificate text-white text-2xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-passion-blue mb-3">2 Certificates</h3>
                            <p class="text-gray-600">Internship & Skill certification to boost your career</p>
                        </div>
                        
                        <!-- Benefit Card 2 -->
                        <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-passion-cyan">
                            <div class="w-16 h-16 bg-gradient-to-br from-cyan-400 to-passion-cyan rounded-full flex items-center justify-center mb-6">
                                <i class="fas fa-box text-white text-2xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-passion-blue mb-3">Hardware Kit</h3>
                            <p class="text-gray-600">Delivered directly to your home with all components</p>
                        </div>
                        
                        <!-- Benefit Card 3 -->
                        <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-blue-600">
                            <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mb-6">
                                <i class="fas fa-video text-white text-2xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-passion-blue mb-3">Live Expert Sessions</h3>
                            <p class="text-gray-600">Learn directly from industry mentors in real-time</p>
                        </div>
                        
                        <!-- Benefit Card 4 -->
                        <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-purple-600">
                            <div class="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center mb-6">
                                <i class="fas fa-industry text-white text-2xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-passion-blue mb-3">Industrial Projects</h3>
                            <p class="text-gray-600">Build functional IoT-Robotics systems for real-world use</p>
                        </div>
                        
                        <!-- Benefit Card 5 -->
                        <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-green-600">
                            <div class="w-16 h-16 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center mb-6">
                                <i class="fas fa-user-tie text-white text-2xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-passion-blue mb-3">Career Mentorship</h3>
                            <p class="text-gray-600">Guidance from top professionals in the industry</p>
                        </div>
                        
                        <!-- Benefit Card 6 -->
                        <div class="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-pink-600">
                            <div class="w-16 h-16 bg-gradient-to-br from-pink-500 to-pink-700 rounded-full flex items-center justify-center mb-6">
                                <i class="fas fa-users text-white text-2xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-passion-blue mb-3">Lifetime Community Access</h3>
                            <p class="text-gray-600">Stay connected with PassionBots innovators forever</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Mentors Section -->
        <section id="mentors" class="py-20 bg-white">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold text-passion-blue mb-4">
                            Meet Your Mentors
                        </h2>
                        <div class="w-24 h-1 bg-passion-orange mx-auto mb-6"></div>
                        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                            "We teach what we build. Learn from the minds behind India's fastest-growing robotics startup."
                        </p>
                    </div>
                    
                    <div class="grid md:grid-cols-4 gap-8">
                        <!-- Mentor Card 1 -->
                        <div class="bg-gradient-to-br from-passion-blue to-blue-900 rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-300">
                            <div class="h-48 bg-gradient-to-br from-passion-orange to-orange-600 flex items-center justify-center">
                                <i class="fas fa-user-circle text-white text-7xl"></i>
                            </div>
                            <div class="p-6 text-white text-center">
                                <h3 class="text-xl font-bold mb-2">Industrial IoT Engineer</h3>
                                <p class="text-sm text-gray-300 mb-3">10+ Years Experience</p>
                                <div class="flex justify-center gap-2">
                                    <span class="bg-passion-orange/30 px-3 py-1 rounded-full text-xs">IoT</span>
                                    <span class="bg-passion-cyan/30 px-3 py-1 rounded-full text-xs">Cloud</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Mentor Card 2 -->
                        <div class="bg-gradient-to-br from-passion-blue to-blue-900 rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-300">
                            <div class="h-48 bg-gradient-to-br from-passion-cyan to-cyan-600 flex items-center justify-center">
                                <i class="fas fa-user-circle text-white text-7xl"></i>
                            </div>
                            <div class="p-6 text-white text-center">
                                <h3 class="text-xl font-bold mb-2">Robotics Specialist</h3>
                                <p class="text-sm text-gray-300 mb-3">Expert in Automation</p>
                                <div class="flex justify-center gap-2">
                                    <span class="bg-passion-orange/30 px-3 py-1 rounded-full text-xs">Robotics</span>
                                    <span class="bg-passion-cyan/30 px-3 py-1 rounded-full text-xs">AI</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Mentor Card 3 -->
                        <div class="bg-gradient-to-br from-passion-blue to-blue-900 rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-300">
                            <div class="h-48 bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center">
                                <i class="fas fa-user-circle text-white text-7xl"></i>
                            </div>
                            <div class="p-6 text-white text-center">
                                <h3 class="text-xl font-bold mb-2">Embedded Systems Trainer</h3>
                                <p class="text-sm text-gray-300 mb-3">Hardware Expert</p>
                                <div class="flex justify-center gap-2">
                                    <span class="bg-passion-orange/30 px-3 py-1 rounded-full text-xs">Arduino</span>
                                    <span class="bg-passion-cyan/30 px-3 py-1 rounded-full text-xs">ESP32</span>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Mentor Card 4 -->
                        <div class="bg-gradient-to-br from-passion-blue to-blue-900 rounded-2xl overflow-hidden shadow-xl transform hover:scale-105 transition-all duration-300">
                            <div class="h-48 bg-gradient-to-br from-green-500 to-green-700 flex items-center justify-center">
                                <i class="fas fa-user-circle text-white text-7xl"></i>
                            </div>
                            <div class="p-6 text-white text-center">
                                <h3 class="text-xl font-bold mb-2">PassionBots Founder</h3>
                                <p class="text-sm text-gray-300 mb-3">Visionary Leader</p>
                                <div class="flex justify-center gap-2">
                                    <span class="bg-passion-orange/30 px-3 py-1 rounded-full text-xs">Strategy</span>
                                    <span class="bg-passion-cyan/30 px-3 py-1 rounded-full text-xs">Innovation</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials Section -->
        <section id="testimonials" class="py-20 bg-gray-50">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold text-passion-blue mb-4">
                            What Our Students Say
                        </h2>
                        <div class="w-24 h-1 bg-passion-orange mx-auto mb-6"></div>
                        <p class="text-xl text-gray-600">Real feedback from real students</p>
                    </div>
                    
                    <div class="grid md:grid-cols-3 gap-6">
                        <!-- Testimonial 1 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-passion-orange">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-orange-400 to-passion-orange rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Riya S.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"The sessions were so practical! The kit helped me actually build what I learned — I even made my own IoT-controlled car!"</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 2 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-passion-cyan">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-cyan-400 to-passion-cyan rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Arjun P.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"Best internship ever. Mentors really guided me one-on-one. Got my two certificates and a great project for my resume."</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 3 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-blue-600">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Karan M.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"Never thought IoT could be this fun. The hardware kit was perfect and everything was explained in simple terms."</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 4 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-purple-600">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Sneha T.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"I'm using the same project I built here as my final-year project! Totally worth it."</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 5 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-600">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Ritik G.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"The industrial mentor sessions were eye-opening. Learnt about real-world sensors and cloud IoT."</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 6 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-pink-600">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-700 rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Priya N.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"The PassionBots community is amazing — I got my doubts cleared even late at night!"</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 7 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-passion-orange">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-orange-400 to-passion-orange rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Yash R.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"Two months of pure learning! Live projects, hardware, and full support from team PassionBots."</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 8 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-passion-cyan">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-cyan-400 to-passion-cyan rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Aarohi V.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"Loved the experience — from setup to coding, everything was hands-on and exciting."</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 9 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-blue-600">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Abhishek S.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"This internship actually helped me crack my college robotics competition!"</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 10 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-purple-600">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Rohit D.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"The IoT dashboard and mobile control part was mind-blowing. Thank you PassionBots!"</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 11 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-600">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-green-500 to-green-700 rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Tanvi P.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"Getting the kit delivered at home and attending live sessions was super convenient."</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 12 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-pink-600">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-700 rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Manish K.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"This wasn't just theory — every session had real project implementation."</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 13 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-passion-orange">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-orange-400 to-passion-orange rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Shivani L.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"The dual certificate made my resume stand out in campus placements."</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 14 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-passion-cyan">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-cyan-400 to-passion-cyan rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Aditi R.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"Totally beginner friendly — even if you're new to coding!"</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                        
                        <!-- Testimonial 15 -->
                        <div class="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-blue-600">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mr-3">
                                    <i class="fas fa-user text-white"></i>
                                </div>
                                <div>
                                    <div class="font-bold text-passion-blue">Rohan T.</div>
                                    <div class="text-sm text-gray-500">Student</div>
                                </div>
                            </div>
                            <p class="text-gray-700 italic">"After this internship, I built my own Wi-Fi controlled robot car — all thanks to PassionBots!"</p>
                            <div class="flex text-yellow-400 mt-3">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- How to Join Section -->
        <section id="how-to-join" class="py-20 bg-white">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold text-passion-blue mb-4">
                            How to Join
                        </h2>
                        <div class="w-24 h-1 bg-passion-orange mx-auto mb-6"></div>
                        <p class="text-xl text-gray-600">4 Simple steps to start your journey</p>
                    </div>
                    
                    <div class="grid md:grid-cols-4 gap-8">
                        <!-- Step 1 -->
                        <div class="text-center">
                            <div class="relative mb-6">
                                <div class="w-20 h-20 bg-gradient-to-br from-passion-orange to-orange-600 rounded-full flex items-center justify-center mx-auto shadow-xl">
                                    <span class="text-white text-3xl font-bold">1</span>
                                </div>
                                <div class="absolute top-10 left-1/2 w-full h-1 bg-gradient-to-r from-passion-orange to-passion-cyan hidden md:block"></div>
                            </div>
                            <h3 class="text-xl font-bold text-passion-blue mb-3">Click Enroll Now</h3>
                            <p class="text-gray-600">Fill the registration form with your details</p>
                        </div>
                        
                        <!-- Step 2 -->
                        <div class="text-center">
                            <div class="relative mb-6">
                                <div class="w-20 h-20 bg-gradient-to-br from-passion-cyan to-cyan-600 rounded-full flex items-center justify-center mx-auto shadow-xl">
                                    <span class="text-white text-3xl font-bold">2</span>
                                </div>
                                <div class="absolute top-10 left-1/2 w-full h-1 bg-gradient-to-r from-passion-cyan to-blue-600 hidden md:block"></div>
                            </div>
                            <h3 class="text-xl font-bold text-passion-blue mb-3">Get Your Hardware Kit</h3>
                            <p class="text-gray-600">Delivered directly to your doorstep</p>
                        </div>
                        
                        <!-- Step 3 -->
                        <div class="text-center">
                            <div class="relative mb-6">
                                <div class="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center mx-auto shadow-xl">
                                    <span class="text-white text-3xl font-bold">3</span>
                                </div>
                                <div class="absolute top-10 left-1/2 w-full h-1 bg-gradient-to-r from-blue-600 to-purple-600 hidden md:block"></div>
                            </div>
                            <h3 class="text-xl font-bold text-passion-blue mb-3">Attend Live Sessions</h3>
                            <p class="text-gray-600">Learn from industry experts in real-time</p>
                        </div>
                        
                        <!-- Step 4 -->
                        <div class="text-center">
                            <div class="relative mb-6">
                                <div class="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-700 rounded-full flex items-center justify-center mx-auto shadow-xl">
                                    <span class="text-white text-3xl font-bold">4</span>
                                </div>
                            </div>
                            <h3 class="text-xl font-bold text-passion-blue mb-3">Build & Earn Certificates</h3>
                            <p class="text-gray-600">Complete projects and get certified</p>
                        </div>
                    </div>
                    
                    <div class="text-center mt-12">
                        <a href="https://wa.me/?text=I%20want%20to%20join%20IoT%20and%20Robotics%20Internship" target="_blank" class="inline-block bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                            <i class="fab fa-whatsapp mr-2"></i>Reserve My Seat on WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- FAQ Section -->
        <section id="faq" class="py-20 bg-gray-50">
            <div class="container mx-auto px-4">
                <div class="max-w-4xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-bold text-passion-blue mb-4">
                            Frequently Asked Questions
                        </h2>
                        <div class="w-24 h-1 bg-passion-orange mx-auto mb-6"></div>
                    </div>
                    
                    <div class="space-y-4">
                        <!-- FAQ 1 -->
                        <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
                            <button class="faq-button w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-all duration-300" onclick="toggleFAQ(this)">
                                <span class="text-lg font-bold text-passion-blue">Is this internship beginner-friendly?</span>
                                <i class="fas fa-chevron-down text-passion-orange transition-transform duration-300"></i>
                            </button>
                            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300">
                                <div class="p-6 pt-0 text-gray-700">
                                    Yes! The internship starts from basics and gradually progresses to advanced topics. No prior experience in IoT or Robotics is required. Our mentors guide you step-by-step through the entire learning process.
                                </div>
                            </div>
                        </div>
                        
                        <!-- FAQ 2 -->
                        <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
                            <button class="faq-button w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-all duration-300" onclick="toggleFAQ(this)">
                                <span class="text-lg font-bold text-passion-blue">Will I get certificates?</span>
                                <i class="fas fa-chevron-down text-passion-orange transition-transform duration-300"></i>
                            </button>
                            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300">
                                <div class="p-6 pt-0 text-gray-700">
                                    Yes, you will receive two official certificates - one for completing the internship and another for demonstrating specific technical skills. Both certificates are digitally signed and can be added to your resume and LinkedIn profile.
                                </div>
                            </div>
                        </div>
                        
                        <!-- FAQ 3 -->
                        <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
                            <button class="faq-button w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-all duration-300" onclick="toggleFAQ(this)">
                                <span class="text-lg font-bold text-passion-blue">Is the hardware kit included?</span>
                                <i class="fas fa-chevron-down text-passion-orange transition-transform duration-300"></i>
                            </button>
                            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300">
                                <div class="p-6 pt-0 text-gray-700">
                                    Absolutely! The hardware kit is included in your registration and will be delivered directly to your home after enrollment. The kit contains all essential components including sensors, microcontrollers, motors, and connectivity modules needed for hands-on projects.
                                </div>
                            </div>
                        </div>
                        
                        <!-- FAQ 4 -->
                        <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
                            <button class="faq-button w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-all duration-300" onclick="toggleFAQ(this)">
                                <span class="text-lg font-bold text-passion-blue">Are sessions live?</span>
                                <i class="fas fa-chevron-down text-passion-orange transition-transform duration-300"></i>
                            </button>
                            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300">
                                <div class="p-6 pt-0 text-gray-700">
                                    Yes! All sessions are conducted live with our expert mentors. This allows for real-time interaction, Q&A, and personalized guidance. Sessions are also recorded and made available to you for future reference, so you can learn at your own pace.
                                </div>
                            </div>
                        </div>
                        
                        <!-- FAQ 5 -->
                        <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
                            <button class="faq-button w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-all duration-300" onclick="toggleFAQ(this)">
                                <span class="text-lg font-bold text-passion-blue">What is the duration of the internship?</span>
                                <i class="fas fa-chevron-down text-passion-orange transition-transform duration-300"></i>
                            </button>
                            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300">
                                <div class="p-6 pt-0 text-gray-700">
                                    The internship runs for 2 months with live sessions scheduled multiple times per week. You can expect 3-4 hours of live sessions weekly, plus additional time for hands-on projects and assignments. The flexible schedule allows you to balance with your studies or other commitments.
                                </div>
                            </div>
                        </div>
                        
                        <!-- FAQ 6 -->
                        <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
                            <button class="faq-button w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 transition-all duration-300" onclick="toggleFAQ(this)">
                                <span class="text-lg font-bold text-passion-blue">What will I learn in this internship?</span>
                                <i class="fas fa-chevron-down text-passion-orange transition-transform duration-300"></i>
                            </button>
                            <div class="faq-content max-h-0 overflow-hidden transition-all duration-300">
                                <div class="p-6 pt-0 text-gray-700">
                                    You'll learn IoT device control, robotics hardware integration, embedded systems programming (Arduino, ESP32), sensor interfacing, cloud-based IoT monitoring, mobile app integration, and real-world industrial project workflows. By the end, you'll have built multiple functional IoT-Robotics systems.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Final CTA Section -->
        <section id="enroll" class="py-20 bg-gradient-to-br from-passion-blue via-blue-900 to-blue-950 relative overflow-hidden">
            <div class="absolute inset-0 opacity-10">
                <div class="circuit-pattern"></div>
            </div>
            
            <div class="container mx-auto px-4 relative z-10">
                <div class="max-w-4xl mx-auto text-center">
                    <div class="inline-block bg-passion-orange/20 border border-passion-orange px-6 py-3 rounded-full text-passion-orange font-bold text-sm mb-8 animate-pulse">
                        <i class="fas fa-fire mr-2"></i>Limited Seats Available
                    </div>
                    
                    <h2 class="text-4xl md:text-6xl font-bold text-white mb-6">
                        Start Your IoT & Robotics<br/>Journey Today!
                    </h2>
                    
                    <p class="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                        Learn, build, and innovate with PassionBots. Only limited seats available for the 10th November batch.
                    </p>
                    
                    <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                        <a href="https://www.passionbots.in" target="_blank" class="bg-passion-orange hover:bg-orange-600 text-white font-bold py-5 px-10 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center justify-center">
                            <i class="fas fa-rocket mr-3"></i>Enroll Now
                        </a>
                        <a href="https://wa.me/?text=I%20want%20to%20join%20IoT%20and%20Robotics%20Internship" target="_blank" class="bg-green-500 hover:bg-green-600 text-white font-bold py-5 px-10 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center justify-center">
                            <i class="fab fa-whatsapp mr-3"></i>WhatsApp Us
                        </a>
                    </div>
                    
                    <div class="grid md:grid-cols-3 gap-8 text-white">
                        <div class="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                            <i class="fas fa-calendar-alt text-passion-orange text-3xl mb-3"></i>
                            <div class="font-bold text-lg mb-2">Starts 10th November</div>
                            <div class="text-sm text-gray-300">Don't miss the batch!</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                            <i class="fas fa-users text-passion-cyan text-3xl mb-3"></i>
                            <div class="font-bold text-lg mb-2">Limited Seats</div>
                            <div class="text-sm text-gray-300">First come, first served</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                            <i class="fas fa-trophy text-passion-orange text-3xl mb-3"></i>
                            <div class="font-bold text-lg mb-2">2 Certificates</div>
                            <div class="text-sm text-gray-300">Boost your career</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-passion-blue text-white py-12">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <div class="grid md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h3 class="text-2xl font-bold mb-4">Passion<span class="text-passion-orange">Bots</span></h3>
                            <p class="text-gray-400">Building Future Engineers through IoT & Robotics Education</p>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4 text-passion-orange">Quick Links</h4>
                            <ul class="space-y-2 text-gray-400">
                                <li><a href="#about" class="hover:text-white transition-colors">About Program</a></li>
                                <li><a href="#benefits" class="hover:text-white transition-colors">Benefits</a></li>
                                <li><a href="#mentors" class="hover:text-white transition-colors">Mentors</a></li>
                                <li><a href="#testimonials" class="hover:text-white transition-colors">Testimonials</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4 text-passion-orange">Contact</h4>
                            <ul class="space-y-2 text-gray-400">
                                <li><i class="fas fa-envelope mr-2"></i>info@passionbots.in</li>
                                <li><i class="fas fa-globe mr-2"></i>www.passionbots.in</li>
                                <li><i class="fab fa-whatsapp mr-2"></i>WhatsApp Support</li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4 text-passion-orange">Follow Us</h4>
                            <div class="flex gap-4">
                                <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-passion-orange transition-all">
                                    <i class="fab fa-facebook"></i>
                                </a>
                                <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-passion-orange transition-all">
                                    <i class="fab fa-instagram"></i>
                                </a>
                                <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-passion-orange transition-all">
                                    <i class="fab fa-linkedin"></i>
                                </a>
                                <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-passion-orange transition-all">
                                    <i class="fab fa-youtube"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div class="border-t border-gray-700 pt-8 text-center text-gray-400">
                        <p>&copy; 2024 PassionBots. All rights reserved. | Building Future Engineers</p>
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
