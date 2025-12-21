import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import { cors } from 'hono/cors'

type Bindings = {
  DB: D1Database;
  RAZORPAY_KEY_ID: string;
  RAZORPAY_KEY_SECRET: string;
  RESEND_API_KEY?: string;
}

const app = new Hono<{ Bindings: Bindings }>()

// Enable CORS for API routes
app.use('/api/*', cors())

// Visitor Analytics Middleware (tracks all page visits)
app.use('*', async (c, next) => {
  // Skip analytics for API and static routes
  if (c.req.path.startsWith('/api/') || c.req.path.startsWith('/static/')) {
    return next()
  }

  try {
    const { env } = c
    const ip = c.req.header('CF-Connecting-IP') || c.req.header('x-forwarded-for') || 'unknown'
    const userAgent = c.req.header('user-agent') || 'unknown'
    const referrer = c.req.header('referer') || 'direct'
    const pageUrl = c.req.path
    
    // Get geolocation from Cloudflare (available in request)
    const country = c.req.header('CF-IPCountry') || 'unknown'
    const city = c.req.header('CF-IPCity') || 'unknown'
    const region = c.req.header('CF-Region') || 'unknown'
    const timezone = c.req.header('CF-Timezone') || 'unknown'

    // Insert analytics data (async, don't wait)
    env.DB.prepare(`
      INSERT INTO visitor_analytics (ip_address, country, city, region, timezone, user_agent, page_url, referrer)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(ip, country, city, region, timezone, userAgent, pageUrl, referrer).run().catch(() => {})

    // Update page views count (async)
    const today = new Date().toISOString().split('T')[0]
    env.DB.prepare(`
      INSERT INTO page_views (page_url, view_count, unique_visitors, date)
      VALUES (?, 1, 1, ?)
      ON CONFLICT(page_url, date) 
      DO UPDATE SET view_count = view_count + 1
    `).bind(pageUrl, today).run().catch(() => {})

  } catch (error) {
    // Silent fail - don't break the app if analytics fails
    console.error('Analytics error:', error)
  }

  return next()
})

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
        <title>IoT & Robotics Internship | PassionBots – Batch 10 Jan 2026</title>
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
        <!-- Global Navigation -->
        <nav class="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-passion-yellow/20">
            <div class="container mx-auto px-4">
                <div class="flex items-center justify-between h-20">
                    <!-- Logo -->
                    <a href="/" class="flex items-center space-x-2">
                        <span class="text-2xl font-black text-white">Passion<span class="text-passion-yellow">Bots</span></span>
                    </a>
                    
                    <!-- Desktop Navigation -->
                    <div class="hidden md:flex items-center space-x-8">
                        <a href="/" class="text-white hover:text-passion-yellow transition-colors font-semibold">
                            IoT & Robotics
                        </a>
                        <div class="relative group">
                            <button class="text-white hover:text-passion-yellow transition-colors font-semibold flex items-center">
                                Drone Course
                                <i class="fas fa-chevron-down ml-2 text-xs"></i>
                            </button>
                            <!-- Dropdown Menu -->
                            <div class="absolute top-full left-0 mt-2 w-64 bg-black/95 backdrop-blur-sm border-2 border-passion-yellow/20 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <div class="p-2">
                                    <a href="/drone-course" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-drone mr-3"></i>Course Overview
                                    </a>
                                    <a href="/drone-curriculum" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-book mr-3"></i>Full Curriculum
                                    </a>
                                    <a href="/drone-course#faq" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-question-circle mr-3"></i>FAQs
                                    </a>
                                    <a href="/drone-course#projects" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-rocket mr-3"></i>Projects
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div class="relative group">
                            <button class="text-white hover:text-passion-yellow transition-colors font-semibold flex items-center">
                                ROS 2 Micro Degree
                                <i class="fas fa-chevron-down ml-2 text-xs"></i>
                            </button>
                            <!-- Dropdown Menu -->
                            <div class="absolute top-full left-0 mt-2 w-64 bg-black/95 backdrop-blur-sm border-2 border-passion-yellow/20 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <div class="p-2">
                                    <a href="/ros2-course" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-robot mr-3"></i>Course Overview
                                    </a>
                                    <a href="/ros2-curriculum" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-book mr-3"></i>Full Curriculum
                                    </a>
                                    <a href="/ros2-course#faq" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-question-circle mr-3"></i>FAQs
                                    </a>
                                    <a href="/ros2-course#projects" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-project-diagram mr-3"></i>Projects
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div class="relative group">
                            <button class="text-white hover:text-passion-yellow transition-colors font-semibold flex items-center">
                                Model Rocketry
                                <i class="fas fa-chevron-down ml-2 text-xs"></i>
                            </button>
                            <div class="absolute top-full left-0 mt-2 w-64 bg-black/95 backdrop-blur-sm border-2 border-passion-yellow/20 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <div class="p-2">
                                    <a href="/model-rocketry" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-rocket mr-3"></i>Workshop Overview
                                    </a>
                                    <a href="/model-rocketry#details" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-info-circle mr-3"></i>Details & Schedule
                                    </a>
                                    <a href="/model-rocketry#kit" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-box mr-3"></i>Kit Included
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div class="relative group">
                            <button class="text-white hover:text-passion-yellow transition-colors font-semibold flex items-center">
                                ISRO Program
                                <i class="fas fa-chevron-down ml-2 text-xs"></i>
                            </button>
                            <div class="absolute top-full left-0 mt-2 w-72 bg-black/95 backdrop-blur-sm border-2 border-passion-yellow/20 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <div class="p-2">
                                    <a href="/isro-program" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-satellite mr-3"></i>Program Overview
                                    </a>
                                    <a href="/isro-program#curriculum" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-book mr-3"></i>8-Week Curriculum
                                    </a>
                                    <a href="/isro-program#projects" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-rocket mr-3"></i>Projects & Certification
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div class="relative group">
                            <button class="text-white hover:text-passion-yellow transition-colors font-semibold flex items-center">
                                AR/VR Programs
                                <i class="fas fa-chevron-down ml-2 text-xs"></i>
                            </button>
                            <div class="absolute top-full left-0 mt-2 w-72 bg-black/95 backdrop-blur-sm border-2 border-passion-yellow/20 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <div class="p-2">
                                    <a href="/ar-vr-programs" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-vr-cardboard mr-3"></i>All Programs
                                    </a>
                                    <a href="/ar-vr-programs#programs" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-graduation-cap mr-3"></i>Choose Your Path
                                    </a>
                                    <a href="/ar-vr-programs#comparison" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-chart-bar mr-3"></i>Compare Programs
                                    </a>
                                    <a href="/ar-vr-programs#syllabus" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-book mr-3"></i>8-Week Syllabus
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div class="relative group">
                            <button class="text-white hover:text-passion-yellow transition-colors font-semibold flex items-center">
                                K-12 Labs
                                <i class="fas fa-chevron-down ml-2 text-xs"></i>
                            </button>
                            <div class="absolute top-full left-0 mt-2 w-72 bg-black/95 backdrop-blur-sm border-2 border-passion-yellow/20 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <div class="p-2">
                                    <a href="/k12-labs" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-school mr-3"></i>Labs Overview
                                    </a>
                                    <a href="/k12-labs#labs" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-flask mr-3"></i>STEM, Robotics & AI
                                    </a>
                                    <a href="/k12-labs#about" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-info-circle mr-3"></i>NEP 2020 Aligned
                                    </a>
                                    <a href="/k12-labs#contact" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-envelope mr-3"></i>Book Demo
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div class="relative group">
                            <button class="text-white hover:text-passion-yellow transition-colors font-semibold flex items-center">
                                More
                                <i class="fas fa-chevron-down ml-2 text-xs"></i>
                            </button>
                            <div class="absolute top-full left-0 mt-2 w-64 bg-black/95 backdrop-blur-sm border-2 border-passion-yellow/20 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <div class="p-2">
                                    <a href="/gallery" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-images mr-3"></i>Gallery
                                    </a>
                                    <a href="https://flyqdrone.in" target="_blank" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-external-link-alt mr-3"></i>FLYQ Drones
                                    </a>
                                    <a href="#contact" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-envelope mr-3"></i>Contact Us
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- CTA Button -->
                    <div class="hidden md:block">
                        <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20know%20about%20PassionBots%20courses.%20Please%20share%20details!" 
                           target="_blank"
                           class="bg-passion-yellow hover:bg-passion-gold text-black font-black px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 inline-flex items-center">
                            <i class="fab fa-whatsapp mr-2"></i>
                            Enroll Now
                        </a>
                    </div>
                    
                    <!-- Mobile Menu Button -->
                    <button id="mobile-menu-btn" class="md:hidden text-white text-2xl">
                        <i class="fas fa-bars"></i>
                    </button>
                </div>
                
                <!-- Mobile Navigation -->
                <div id="mobile-menu" class="hidden md:hidden pb-4">
                    <div class="flex flex-col space-y-2">
                        <a href="/" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            IoT & Robotics Internship
                        </a>
                        <a href="/drone-course" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-drone mr-2"></i>Drone Course Overview
                        </a>
                        <a href="/drone-curriculum" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-book mr-2"></i>Drone Curriculum
                        </a>
                        <a href="/drone-course#faq" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-question-circle mr-2"></i>FAQs
                        </a>

                        <a href="/ros2-course" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-robot mr-2"></i>ROS 2 Micro Degree
                        </a>
                        <a href="/ros2-curriculum" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-book mr-2"></i>ROS 2 Curriculum
                        </a>

                        <a href="/model-rocketry" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-rocket mr-2"></i>Model Rocketry Workshop
                        </a>

                        <a href="/isro-program" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-satellite mr-2"></i>ISRO × PassionBots Program
                        </a>

                        <a href="/ar-vr-programs" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-vr-cardboard mr-2"></i>AR/VR Training Programs
                        </a>

                        <a href="/k12-labs" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-school mr-2"></i>K-12 STEM & Robotics Labs
                        </a>

                        <a href="/gallery" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-images mr-2"></i>Gallery
                        </a>

                        <a href="https://flyqdrone.in" target="_blank" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            FLYQ Drones
                        </a>
                        <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20know%20about%20PassionBots%20courses.%20Please%20share%20details!" 
                           target="_blank"
                           class="bg-passion-yellow text-black font-black px-6 py-3 rounded-full text-center mt-4">
                            <i class="fab fa-whatsapp mr-2"></i>Enroll via WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </nav>
        
        <!-- Hero Section -->
        <section id="hero" class="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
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
                                <i class="fas fa-bolt mr-2"></i>Batch Starts 10th January
                            </div>
                            
                            <h2 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight">
                                🚀 IoT & Robotics Internship<br/>
                                <span class="text-passion-yellow">– Batch Starts 10th January!</span>
                            </h2>
                            
                            <p class="text-base sm:text-lg md:text-xl lg:text-2xl text-gray-300 font-light leading-relaxed">
                                2-Month Internship | Live Sessions | Industrial Mentorship | Hardware Kit Included
                            </p>
                            
                            <!-- Key Highlights Grid -->
                            <div class="grid grid-cols-2 gap-3 sm:gap-4 md:gap-6 py-8">
                                <div class="bg-passion-dark border-2 border-passion-yellow/20 p-3 sm:p-4 md:p-6 rounded-xl hover:border-passion-yellow transition-all duration-300 group">
                                    <i class="fas fa-certificate text-passion-yellow text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform"></i>
                                    <div class="font-black text-xl sm:text-2xl md:text-3xl text-white mb-1">2</div>
                                    <div class="text-xs sm:text-sm text-gray-400 uppercase tracking-wide">Certificates</div>
                                </div>
                                
                                <div class="bg-passion-dark border-2 border-passion-yellow/20 p-3 sm:p-4 md:p-6 rounded-xl hover:border-passion-yellow transition-all duration-300 group">
                                    <i class="fas fa-box-open text-passion-yellow text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform"></i>
                                    <div class="font-black text-xl sm:text-2xl md:text-3xl text-white mb-1">Hardware Kit</div>
                                    <div class="text-xs sm:text-sm text-gray-400 uppercase tracking-wide">Delivered Free</div>
                                </div>
                                
                                <div class="bg-passion-dark border-2 border-passion-yellow/20 p-3 sm:p-4 md:p-6 rounded-xl hover:border-passion-yellow transition-all duration-300 group">
                                    <i class="fas fa-video text-passion-yellow text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform"></i>
                                    <div class="font-black text-xl sm:text-2xl md:text-3xl text-white mb-1">Live</div>
                                    <div class="text-xs sm:text-sm text-gray-400 uppercase tracking-wide">Expert Sessions</div>
                                </div>
                                
                                <div class="bg-passion-dark border-2 border-passion-yellow/20 p-3 sm:p-4 md:p-6 rounded-xl hover:border-passion-yellow transition-all duration-300 group">
                                    <i class="fas fa-industry text-passion-yellow text-2xl sm:text-3xl md:text-4xl mb-2 sm:mb-3 md:mb-4 group-hover:scale-110 transition-transform"></i>
                                    <div class="font-black text-xl sm:text-2xl md:text-3xl text-white mb-1">Industrial</div>
                                    <div class="text-xs sm:text-sm text-gray-400 uppercase tracking-wide">Mentorship</div>
                                </div>
                            </div>
                            
                            <!-- CTA Buttons -->
                            <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                                <button onclick="openEnrollmentModal()" class="group relative bg-passion-yellow hover:bg-yellow-400 text-black font-black py-4 sm:py-5 px-6 sm:px-10 rounded-full text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-passion-yellow/50 text-center overflow-hidden cursor-pointer">
                                    <span class="relative z-10 flex items-center justify-center">
                                        <i class="fas fa-rocket mr-2 sm:mr-3"></i>ENROLL NOW
                                    </span>
                                    <div class="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
                                </button>
                                <a href="#about" class="bg-transparent border-2 sm:border-3 border-passion-yellow text-passion-yellow hover:bg-passion-yellow hover:text-black font-black py-4 sm:py-5 px-6 sm:px-10 rounded-full text-base sm:text-lg transition-all duration-300 text-center">
                                    <i class="fas fa-info-circle mr-2 sm:mr-3"></i>LEARN MORE
                                </a>
                            </div>
                        </div>
                        
                        <!-- Right Column: Poster -->
                        <div class="relative animate-slide-in-right mt-8 lg:mt-0">
                            <div class="relative z-10 rounded-xl sm:rounded-2xl overflow-hidden border-2 sm:border-4 border-passion-yellow shadow-2xl shadow-passion-yellow/30">
                                <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=1200&q=80" alt="IoT & Robotics Internship - Batch Starts 10th January 2026" class="w-full h-auto" />
                            </div>
                            <!-- Decorative Elements - Hidden on mobile -->
                            <div class="hidden md:block absolute -top-8 -right-8 w-32 h-32 bg-passion-yellow rounded-full blur-3xl opacity-50 animate-pulse"></div>
                            <div class="hidden md:block absolute -bottom-8 -left-8 w-40 h-40 bg-passion-yellow rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>
                            
                            <!-- Floating Badge - Responsive sizing -->
                            <div class="absolute -top-4 sm:-top-6 -left-4 sm:-left-6 bg-black border-2 sm:border-3 border-passion-yellow text-passion-yellow px-4 sm:px-8 py-2 sm:py-4 rounded-xl sm:rounded-2xl font-black shadow-2xl animate-float transform rotate-3">
                                <div class="text-lg sm:text-2xl">LIMITED</div>
                                <div class="text-xs sm:text-sm uppercase tracking-wide">Seats Available</div>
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
                    <div style="background: #f0f0f0; padding: 40px; border-radius: 20px;">
                        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; max-width: 1000px; margin: 0 auto;">
                            <!-- University 1: VIT -->
                            <div style="background: white; padding: 16px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); width: 140px; border: 2px solid #FFD700;">
                                <div style="width: 80px; height: 80px; margin: 0 auto; background: #f0f0f0; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: bold; color: #666;">
                                    VIT
                                </div>
                                <p style="font-size: 12px; text-align: center; margin-top: 8px; font-weight: 600; color: #333;">VIT University</p>
                            </div>
                            
                            <!-- University 2: BITS Pilani -->
                            <div style="background: white; padding: 16px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); width: 140px; border: 2px solid #FFD700;">
                                <div style="width: 80px; height: 80px; margin: 0 auto; background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: bold; color: white; text-align: center; line-height: 1.2;">
                                    BITS<br/>Pilani
                                </div>
                                <p style="font-size: 12px; text-align: center; margin-top: 8px; font-weight: 600; color: #333;">BITS Pilani</p>
                            </div>
                            
                            <!-- University 3: SRM -->
                            <div style="background: white; padding: 16px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); width: 140px; border: 2px solid #FFD700;">
                                <div style="width: 80px; height: 80px; margin: 0 auto; background: linear-gradient(135deg, #0369a1 0%, #0ea5e9 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: bold; color: white;">
                                    SRM
                                </div>
                                <p style="font-size: 12px; text-align: center; margin-top: 8px; font-weight: 600; color: #333;">SRM University</p>
                            </div>
                            
                            <!-- University 4: DY Patil -->
                            <div style="background: white; padding: 16px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); width: 140px; border: 2px solid #FFD700;">
                                <div style="width: 80px; height: 80px; margin: 0 auto; background: linear-gradient(135deg, #991b1b 0%, #dc2626 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: bold; color: white; text-align: center; line-height: 1.2;">
                                    DY<br/>Patil
                                </div>
                                <p style="font-size: 12px; text-align: center; margin-top: 8px; font-weight: 600; color: #333;">DY Patil</p>
                            </div>
                            
                            <!-- University 5: Jadavpur -->
                            <div style="background: white; padding: 16px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); width: 140px; border: 2px solid #FFD700;">
                                <div style="width: 80px; height: 80px; margin: 0 auto; background: linear-gradient(135deg, #065f46 0%, #10b981 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: bold; color: white; text-align: center; line-height: 1.2;">
                                    Jadavpur
                                </div>
                                <p style="font-size: 12px; text-align: center; margin-top: 8px; font-weight: 600; color: #333;">Jadavpur</p>
                            </div>
                            
                            <!-- University 6: Hansraj -->
                            <div style="background: white; padding: 16px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); width: 140px; border: 2px solid #FFD700;">
                                <div style="width: 80px; height: 80px; margin: 0 auto; background: linear-gradient(135deg, #7c2d12 0%, #ea580c 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: bold; color: white; text-align: center; line-height: 1.2;">
                                    Hansraj
                                </div>
                                <p style="font-size: 12px; text-align: center; margin-top: 8px; font-weight: 600; color: #333;">Hansraj</p>
                            </div>
                            
                            <!-- University 7: NIT -->
                            <div style="background: white; padding: 16px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); width: 140px; border: 2px solid #FFD700;">
                                <div style="width: 80px; height: 80px; margin: 0 auto; background: linear-gradient(135deg, #4c1d95 0%, #8b5cf6 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: bold; color: white;">
                                    NIT
                                </div>
                                <p style="font-size: 12px; text-align: center; margin-top: 8px; font-weight: 600; color: #333;">NIT</p>
                            </div>
                            
                            <!-- University 8: IIT -->
                            <div style="background: white; padding: 16px; border-radius: 12px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); width: 140px; border: 2px solid #FFD700;">
                                <div style="width: 80px; height: 80px; margin: 0 auto; background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: bold; color: white;">
                                    IIT
                                </div>
                                <p style="font-size: 12px; text-align: center; margin-top: 8px; font-weight: 600; color: #333;">IIT</p>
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

        <!-- Testimonials Section - WhatsApp Style -->
        <section id="testimonials" class="py-24 bg-gradient-to-b from-black via-passion-dark to-black relative overflow-hidden">
            <div class="absolute inset-0 opacity-10">
                <div class="tech-grid"></div>
            </div>
            
            <div class="container mx-auto px-4 relative z-10">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-16">
                        <div class="inline-block bg-passion-yellow px-6 py-2 rounded-full text-black font-black text-sm uppercase tracking-wide mb-6">
                            💬 Student Testimonials
                        </div>
                        <h2 class="text-5xl md:text-6xl font-black text-white mb-6 leading-tight">
                            What Our Students Say
                        </h2>
                        <div class="w-32 h-2 bg-passion-yellow mx-auto mb-6"></div>
                        <p class="text-xl text-gray-400 font-light">Real messages from real students who transformed their careers</p>
                    </div>
                    
                    <!-- WhatsApp Chat Container -->
                    <div class="whatsapp-container bg-gradient-to-br from-gray-900/80 to-black/80 rounded-3xl p-8 md:p-12 border-2 border-passion-yellow/30 shadow-2xl">
                        <div class="whatsapp-scrollable">
                            <!-- Message 1 - Grey (Left) -->
                            <div class="whatsapp-bubble-grey scroll-animate animate-left">
                                <strong>Riya S.</strong>
                                Loved how we actually built IoT projects with real kits! 🤖
                                <div class="time">2 weeks ago</div>
                            </div>
                            
                            <!-- Message 2 - Green (Right) -->
                            <div class="whatsapp-bubble-green scroll-animate animate-right">
                                <strong>Arjun M.</strong>
                                The live sessions with industry mentors were game-changers! 🚀
                                <div class="time">2 weeks ago</div>
                            </div>
                            
                            <!-- Message 3 - Grey (Left) -->
                            <div class="whatsapp-bubble-grey scroll-animate animate-left">
                                <strong>Priya K.</strong>
                                Got my dream IoT job right after completing the internship! 💼
                                <div class="time">2 weeks ago</div>
                            </div>
                            
                            <!-- Message 4 - Green (Right) -->
                            <div class="whatsapp-bubble-green scroll-animate animate-right">
                                <strong>Rahul T.</strong>
                                Hardware kit quality exceeded expectations. Worth every rupee! ⚡
                                <div class="time">1 week ago</div>
                            </div>
                            
                            <!-- Message 5 - Grey (Left) -->
                            <div class="whatsapp-bubble-grey scroll-animate animate-left">
                                <strong>Sneha P.</strong>
                                Best investment in my career. Learned so much in 2 months! 📚
                                <div class="time">1 week ago</div>
                            </div>
                            
                            <!-- Message 6 - Green (Right) -->
                            <div class="whatsapp-bubble-green scroll-animate animate-right">
                                <strong>Vikram R.</strong>
                                The capstone project helped me understand real IoT systems. 🔧
                                <div class="time">1 week ago</div>
                            </div>
                            
                            <!-- Message 7 - Grey (Left) -->
                            <div class="whatsapp-bubble-grey scroll-animate animate-left">
                                <strong>Anjali S.</strong>
                                Certificates are recognized by top companies. Got 3 interview calls! 📞
                                <div class="time">6 days ago</div>
                            </div>
                            
                            <!-- Message 8 - Green (Right) -->
                            <div class="whatsapp-bubble-green scroll-animate animate-right">
                                <strong>Karthik N.</strong>
                                Cloud integration module was incredibly practical and useful. ☁️
                                <div class="time">6 days ago</div>
                            </div>
                            
                            <!-- Message 9 - Grey (Left) -->
                            <div class="whatsapp-bubble-grey scroll-animate animate-left">
                                <strong>Meera J.</strong>
                                From zero coding knowledge to building robots. Amazing journey! 🤩
                                <div class="time">5 days ago</div>
                            </div>
                            
                            <!-- Message 10 - Green (Right) -->
                            <div class="whatsapp-bubble-green scroll-animate animate-right">
                                <strong>Aditya B.</strong>
                                Industrial mentorship gave real-world perspective. Highly recommend! ⭐
                                <div class="time">5 days ago</div>
                            </div>
                            
                            <!-- Message 11 - Grey (Left) -->
                            <div class="whatsapp-bubble-grey scroll-animate animate-left">
                                <strong>Divya M.</strong>
                                The community support is fantastic. Still connected with batchmates! 👥
                                <div class="time">4 days ago</div>
                            </div>
                            
                            <!-- Message 12 - Green (Right) -->
                            <div class="whatsapp-bubble-green scroll-animate animate-right">
                                <strong>Rohan L.</strong>
                                Career support team helped me land my first IoT role! 🎯
                                <div class="time">4 days ago</div>
                            </div>
                            
                            <!-- Message 13 - Grey (Left) -->
                            <div class="whatsapp-bubble-grey scroll-animate animate-left">
                                <strong>Pooja G.</strong>
                                Hands-on approach made learning Arduino so easy and fun! 🎮
                                <div class="time">3 days ago</div>
                            </div>
                            
                            <!-- Message 14 - Green (Right) -->
                            <div class="whatsapp-bubble-green scroll-animate animate-right">
                                <strong>Siddharth V.</strong>
                                Project portfolio impressed recruiters during interviews! 💪
                                <div class="time">3 days ago</div>
                            </div>
                            
                            <!-- Message 15 - Grey (Left) -->
                            <div class="whatsapp-bubble-grey scroll-animate animate-left">
                                <strong>Kavya R.</strong>
                                Two months that changed my career trajectory completely! 🌟
                                <div class="time">2 days ago</div>
                            </div>
                        </div>
                        
                        <!-- Scroll Indicator -->
                        <div class="text-center mt-8 text-gray-400 text-sm flex items-center justify-center gap-2">
                            <i class="fas fa-arrow-down animate-bounce"></i>
                            <span>Scroll to see more messages</span>
                            <i class="fas fa-arrow-down animate-bounce"></i>
                        </div>
                    </div>
                    
                    <!-- Join CTA -->
                    <div class="text-center mt-12">
                        <p class="text-2xl text-passion-yellow font-bold mb-6">
                            Want to be our next success story?
                        </p>
                        <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20PassionBots%20IoT%20%26%20Robotics%20Internship%20starting%2010th%20January%202026.%20I'd%20like%20to%20know%20more%20about%3A%0A%0A%E2%9C%85%20Hardware%20Kit%20details%20(Arduino,%20ESP32,%20sensors)%0A%E2%9C%85%20Live%20session%20schedule%20(weekends%20%2B%20weekdays)%0A%E2%9C%85%20Premium%20vs%20Learning-Only%20package%20comparison%0A%E2%9C%85%20Pricing%20and%20enrollment%20process%0A%E2%9C%85%20Dual%20certification%20details%0A%0APlease%20share%20complete%20information!" 
                           target="_blank" class="inline-flex items-center gap-3 bg-passion-yellow hover:bg-yellow-500 text-black font-black px-10 py-5 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-xl shadow-passion-yellow/50">
                            <i class="fab fa-whatsapp text-2xl"></i>
                            Join Our WhatsApp Group
                        </a>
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
                        <button onclick="openEnrollmentModal()" class="inline-flex items-center bg-green-600 hover:bg-green-700 text-white font-black py-6 px-12 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl cursor-pointer">
                            <i class="fas fa-rocket mr-3 text-2xl"></i>Reserve My Seat Now
                        </button>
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
                                
                                <button onclick="addToCart('premium', 'Premium Kit Program', 14999)" class="block w-full bg-passion-yellow hover:bg-yellow-400 text-black font-black py-5 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-xl text-center cursor-pointer">
                                    <i class="fas fa-shopping-cart mr-2"></i>ADD TO CART
                                </button>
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
                                
                                <button onclick="addToCart('learning-only', 'Learning-Only Program', 7999)" class="block w-full bg-white hover:bg-gray-200 text-black font-black py-5 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-xl text-center cursor-pointer">
                                    <i class="fas fa-shopping-cart mr-2"></i>ADD TO CART
                                </button>
                                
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
                                <a href="https://wa.me/919137361474?text=Hi!%20I%20need%20help%20choosing%20between%20Premium%20and%20Learning-Only%20packages%20for%20the%20PassionBots%20IoT%20%26%20Robotics%20Internship%20starting%2010th%20January%202026.%20Please%20explain%20the%20differences%20and%20help%20me%20decide!" target="_blank" class="inline-flex items-center bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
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
                        Learn, build, and innovate with PassionBots. Only limited seats available for the 10th January batch.
                    </p>
                    
                    <div class="flex flex-col sm:flex-row gap-6 justify-center mb-16">
                        <button onclick="openEnrollmentModal()" class="group relative bg-black hover:bg-passion-dark text-passion-yellow font-black py-6 px-12 rounded-full text-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl overflow-hidden cursor-pointer">
                            <span class="relative z-10 flex items-center justify-center">
                                <i class="fas fa-rocket mr-3"></i>ENROLL NOW
                            </span>
                        </button>
                        <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20PassionBots%20IoT%20%26%20Robotics%20Internship%20starting%2010th%20January%202026.%20I'd%20like%20to%20know%20more%20about%3A%0A%0A%E2%9C%85%20Hardware%20Kit%20details%20(Arduino,%20ESP32,%20sensors)%0A%E2%9C%85%20Live%20session%20schedule%20(weekends%20%2B%20weekdays)%0A%E2%9C%85%20Premium%20vs%20Learning-Only%20package%20comparison%0A%E2%9C%85%20Pricing%20and%20enrollment%20process%0A%E2%9C%85%20Dual%20certification%20details%0A%0APlease%20share%20complete%20information!" target="_blank" class="bg-green-600 hover:bg-green-700 text-white font-black py-6 px-12 rounded-full text-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center justify-center">
                            <i class="fab fa-whatsapp mr-3"></i>WHATSAPP US
                        </a>
                    </div>
                    
                    <div class="grid md:grid-cols-3 gap-8">
                        <div class="bg-black text-white p-8 rounded-3xl border-4 border-black">
                            <i class="fas fa-calendar-alt text-passion-yellow text-4xl mb-4"></i>
                            <div class="font-black text-2xl mb-2">Starts 10th January</div>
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
                    <div class="grid md:grid-cols-5 gap-12 mb-12">
                        <div>
                            <h3 class="text-3xl font-black mb-4">Passion<span class="text-passion-yellow">Bots</span></h3>
                            <p class="text-gray-400 leading-relaxed">Building Future Engineers through IoT & Robotics Education</p>
                            <div class="w-20 h-1 bg-passion-yellow mt-4"></div>
                        </div>
                        <div>
                            <h4 class="font-black mb-6 text-passion-yellow text-lg uppercase tracking-wide">Programs</h4>
                            <ul class="space-y-3 text-gray-400">
                                <li><a href="/" class="hover:text-passion-yellow transition-colors font-medium">IoT & Robotics</a></li>
                                <li><a href="/drone-course" class="hover:text-passion-yellow transition-colors font-medium">Drone Engineering</a></li>
                                <li><a href="/ros2-course" class="hover:text-passion-yellow transition-colors font-medium">ROS 2 Micro Degree</a></li>
                                <li><a href="/model-rocketry" class="hover:text-passion-yellow transition-colors font-medium">Model Rocketry</a></li>
                                <li><a href="/isro-program" class="hover:text-passion-yellow transition-colors font-medium">ISRO Program</a></li>
                                <li><a href="/ar-vr-programs" class="hover:text-passion-yellow transition-colors font-medium">AR/VR Programs</a></li>
                                <li><a href="/k12-labs" class="hover:text-passion-yellow transition-colors font-medium">K-12 STEM Labs ✨</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-black mb-6 text-passion-yellow text-lg uppercase tracking-wide">Quick Links</h4>
                            <ul class="space-y-3 text-gray-400">
                                <li><a href="#about" class="hover:text-passion-yellow transition-colors font-medium">About Program</a></li>
                                <li><a href="#benefits" class="hover:text-passion-yellow transition-colors font-medium">Benefits</a></li>
                                <li><a href="#mentors" class="hover:text-passion-yellow transition-colors font-medium">Mentors</a></li>
                                <li><a href="#testimonials" class="hover:text-passion-yellow transition-colors font-medium">Testimonials</a></li>
                                <li><a href="/gallery" class="hover:text-passion-yellow transition-colors font-medium">Gallery</a></li>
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
                        <p class="text-gray-400 font-medium">&copy; 2026 PassionBots. All rights reserved. | <span class="text-passion-yellow font-bold">Building Future Engineers</span></p>
                    </div>
                </div>
            </div>
        </footer>

        <!-- Enrollment Form Modal -->
        <div id="enrollment-modal" class="fixed inset-0 bg-black/80 hidden items-center justify-center z-50 p-4">
            <div class="bg-white rounded-3xl max-w-2xl w-full p-8 relative max-h-[90vh] overflow-y-auto">
                <!-- Close button -->
                <button onclick="closeEnrollmentModal()" class="absolute top-4 right-4 text-gray-500 hover:text-black transition-colors">
                    <i class="fas fa-times text-2xl"></i>
                </button>
                
                <!-- Form header -->
                <div class="text-center mb-8">
                    <h2 class="text-4xl font-black mb-2">Enroll Now 🚀</h2>
                    <p class="text-gray-600">Fill in your details to join the internship batch starting 10th January</p>
                </div>
                
                <!-- Form -->
                <form id="enrollment-form" class="space-y-6">
                    <!-- Name -->
                    <div>
                        <label class="block text-sm font-bold mb-2 text-gray-800">Full Name *</label>
                        <input type="text" name="name" required 
                               class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-passion-yellow outline-none transition-colors"
                               placeholder="Enter your full name">
                    </div>
                    
                    <!-- Email -->
                    <div>
                        <label class="block text-sm font-bold mb-2 text-gray-800">Email Address *</label>
                        <input type="email" name="email" required 
                               class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-passion-yellow outline-none transition-colors"
                               placeholder="your.email@example.com">
                    </div>
                    
                    <!-- Phone -->
                    <div>
                        <label class="block text-sm font-bold mb-2 text-gray-800">Phone Number * (10 digits)</label>
                        <input type="tel" name="phone" required pattern="[0-9]{10}" 
                               class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-passion-yellow outline-none transition-colors"
                               placeholder="9876543210">
                    </div>
                    
                    <!-- Course Type -->
                    <div>
                        <label class="block text-sm font-bold mb-2 text-gray-800">Select Course Package *</label>
                        <select name="course_type" required 
                                class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-passion-yellow outline-none transition-colors bg-white">
                            <option value="">Choose your package...</option>
                            <option value="premium">Premium Kit - ₹14,999 (Hardware Kit + Live Sessions + Certificates)</option>
                            <option value="learning-only">Learning-Only - ₹7,999 (Virtual Labs + Live Sessions + Certificates)</option>
                        </select>
                    </div>
                    
                    <!-- University -->
                    <div>
                        <label class="block text-sm font-bold mb-2 text-gray-800">University/College</label>
                        <input type="text" name="university" 
                               class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-passion-yellow outline-none transition-colors"
                               placeholder="e.g., VIT, BITS Pilani, SRM...">
                    </div>
                    
                    <!-- Year of Study -->
                    <div>
                        <label class="block text-sm font-bold mb-2 text-gray-800">Year of Study</label>
                        <select name="year_of_study" 
                                class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-passion-yellow outline-none transition-colors bg-white">
                            <option value="">Choose...</option>
                            <option value="1st">1st Year</option>
                            <option value="2nd">2nd Year</option>
                            <option value="3rd">3rd Year</option>
                            <option value="4th">4th Year / Final Year</option>
                            <option value="graduated">Graduated / Working Professional</option>
                        </select>
                    </div>
                    
                    <!-- Message -->
                    <div>
                        <label class="block text-sm font-bold mb-2 text-gray-800">Additional Message (Optional)</label>
                        <textarea name="message" rows="3" 
                                  class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-passion-yellow outline-none transition-colors"
                                  placeholder="Any questions or special requests?"></textarea>
                    </div>
                    
                    <!-- Submit Button -->
                    <button type="submit" 
                            class="w-full bg-passion-yellow hover:bg-yellow-400 text-black font-black py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-xl">
                        <i class="fas fa-paper-plane mr-2"></i>Submit Enrollment
                    </button>
                </form>
                
                <!-- Success/Error Message -->
                <div id="form-message" class="hidden mt-4 p-4 rounded-lg text-center"></div>
            </div>
        </div>

        <!-- Shopping Cart Modal -->
        <div id="cart-modal" class="fixed inset-0 bg-black/80 hidden items-center justify-center z-50 p-4">
            <div class="bg-white rounded-3xl max-w-3xl w-full p-8 relative max-h-[90vh] overflow-y-auto">
                <button onclick="closeCartModal()" class="absolute top-4 right-4 text-gray-500 hover:text-black transition-colors">
                    <i class="fas fa-times text-2xl"></i>
                </button>
                
                <div class="text-center mb-8">
                    <h2 class="text-4xl font-black mb-2">Shopping Cart 🛒</h2>
                    <p class="text-gray-600">Review your items before checkout</p>
                </div>
                
                <!-- 30-Minute Discount Offer -->
                <div id="discount-banner" class="bg-gradient-to-r from-red-500 to-orange-500 text-white p-6 rounded-2xl mb-6">
                    <div class="flex items-center justify-between">
                        <div>
                            <h3 class="text-2xl font-black mb-2">🎉 Limited Time Offer!</h3>
                            <p class="text-lg">Complete checkout within <span id="countdown-timer" class="font-black text-yellow-300">30:00</span> to get <strong class="text-yellow-300">15% OFF</strong>!</p>
                            <p class="text-sm mt-2 opacity-90">Use code: <span class="bg-white text-red-500 px-3 py-1 rounded font-black">QUICK15</span></p>
                        </div>
                        <div class="text-6xl animate-bounce">⏰</div>
                    </div>
                </div>
                
                <!-- Cart Items -->
                <div id="cart-items-container" class="space-y-4 mb-6">
                    <!-- Cart items will be inserted here by JavaScript -->
                </div>
                
                <!-- Cart Summary -->
                <div class="border-t-2 border-gray-200 pt-6">
                    <div class="space-y-3 mb-6">
                        <div class="flex justify-between text-lg">
                            <span class="text-gray-600">Subtotal:</span>
                            <span class="font-bold" id="cart-subtotal">₹0</span>
                        </div>
                        <div id="discount-row" class="flex justify-between text-lg text-green-600 hidden">
                            <span>Discount (15%):</span>
                            <span class="font-bold" id="cart-discount">-₹0</span>
                        </div>
                        <div class="flex justify-between text-2xl font-black border-t-2 border-gray-200 pt-3">
                            <span>Total:</span>
                            <span class="text-passion-yellow" id="cart-total">₹0</span>
                        </div>
                    </div>
                    
                    <button onclick="proceedToCheckout()" class="w-full bg-passion-yellow hover:bg-yellow-400 text-black font-black py-4 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-xl">
                        <i class="fas fa-credit-card mr-2"></i>PROCEED TO CHECKOUT
                    </button>
                </div>
            </div>
        </div>

        <!-- Floating Cart Button -->
        <button id="floating-cart-btn" onclick="openCartModal()" 
                class="fixed bottom-8 right-8 bg-passion-yellow hover:bg-yellow-400 text-black rounded-full w-16 h-16 flex items-center justify-center shadow-2xl transition-all duration-300 transform hover:scale-110 z-40 hidden">
            <i class="fas fa-shopping-cart text-2xl"></i>
            <span id="cart-count" class="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-black">0</span>
        </button>

        <script src="/static/app.js"></script>
        <script>
          // Mobile menu toggle
          document.getElementById('mobile-menu-btn').addEventListener('click', function() {
            const menu = document.getElementById('mobile-menu');
            const icon = this.querySelector('i');
            menu.classList.toggle('hidden');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
          });

          // Shopping Cart System
          let cart = JSON.parse(localStorage.getItem('passionbots_cart')) || [];
          let discountTimerEnd = localStorage.getItem('passionbots_timer_end');
          let countdownInterval = null;

          // Initialize countdown timer on page load
          if (discountTimerEnd) {
            startCountdownTimer();
          }

          function addToCart(courseType, courseName, price) {
            // Check if item already in cart
            const existingItem = cart.find(item => item.courseType === courseType);
            
            if (existingItem) {
              alert('This course is already in your cart!');
              openCartModal();
              return;
            }

            // Add to cart
            cart.push({
              courseType: courseType,
              courseName: courseName,
              price: price
            });

            // Start 30-minute countdown if first item
            if (cart.length === 1) {
              const endTime = Date.now() + (30 * 60 * 1000); // 30 minutes from now
              localStorage.setItem('passionbots_timer_end', endTime);
              discountTimerEnd = endTime;
              startCountdownTimer();
            }

            // Save cart
            localStorage.setItem('passionbots_cart', JSON.stringify(cart));
            updateCartUI();
            openCartModal();

            // Show success message
            showToast('✅ Added to cart successfully!');
          }

          function removeFromCart(courseType) {
            cart = cart.filter(item => item.courseType !== courseType);
            localStorage.setItem('passionbots_cart', JSON.stringify(cart));
            
            // Clear timer if cart is empty
            if (cart.length === 0) {
              localStorage.removeItem('passionbots_timer_end');
              discountTimerEnd = null;
              if (countdownInterval) {
                clearInterval(countdownInterval);
                countdownInterval = null;
              }
            }
            
            updateCartUI();
            showToast('❌ Removed from cart');
          }

          function updateCartUI() {
            const cartCount = document.getElementById('cart-count');
            const floatingCartBtn = document.getElementById('floating-cart-btn');
            const cartItemsContainer = document.getElementById('cart-items-container');
            
            // Update cart count
            cartCount.textContent = cart.length;
            
            // Show/hide floating cart button
            if (cart.length > 0) {
              floatingCartBtn.classList.remove('hidden');
            } else {
              floatingCartBtn.classList.add('hidden');
            }

            // Update cart items display
            if (cart.length === 0) {
              cartItemsContainer.innerHTML = '<div class="text-center py-12"><i class="fas fa-shopping-cart text-6xl text-gray-300 mb-4"></i><p class="text-gray-500 text-xl">Your cart is empty</p></div>';
            } else {
              cartItemsContainer.innerHTML = cart.map(item => \`
                <div class="flex items-center justify-between bg-gray-50 p-4 rounded-xl">
                  <div class="flex-1">
                    <h4 class="font-black text-lg">\${item.courseName}</h4>
                    <p class="text-sm text-gray-600">\${item.courseType === 'premium' ? 'With Hardware Kit' : 'Learning-Only'}</p>
                  </div>
                  <div class="flex items-center gap-4">
                    <span class="text-2xl font-black text-passion-yellow">₹\${item.price.toLocaleString('en-IN')}</span>
                    <button onclick="removeFromCart('\${item.courseType}')" class="text-red-500 hover:text-red-700 transition-colors">
                      <i class="fas fa-trash text-xl"></i>
                    </button>
                  </div>
                </div>
              \`).join('');
            }

            // Calculate totals
            const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
            const isDiscountValid = discountTimerEnd && Date.now() < discountTimerEnd;
            const discount = isDiscountValid ? Math.round(subtotal * 0.15) : 0;
            const total = subtotal - discount;

            document.getElementById('cart-subtotal').textContent = '₹' + subtotal.toLocaleString('en-IN');
            document.getElementById('cart-discount').textContent = '-₹' + discount.toLocaleString('en-IN');
            document.getElementById('cart-total').textContent = '₹' + total.toLocaleString('en-IN');

            // Show/hide discount row
            const discountRow = document.getElementById('discount-row');
            if (isDiscountValid && cart.length > 0) {
              discountRow.classList.remove('hidden');
            } else {
              discountRow.classList.add('hidden');
            }
          }

          function startCountdownTimer() {
            // Clear existing interval
            if (countdownInterval) {
              clearInterval(countdownInterval);
            }

            function updateTimer() {
              if (!discountTimerEnd) return;
              
              const now = Date.now();
              const remaining = discountTimerEnd - now;

              if (remaining <= 0) {
                // Timer expired
                document.getElementById('countdown-timer').textContent = 'EXPIRED';
                document.getElementById('discount-banner').classList.add('opacity-50');
                clearInterval(countdownInterval);
                localStorage.removeItem('passionbots_timer_end');
                discountTimerEnd = null;
                updateCartUI();
                return;
              }

              const minutes = Math.floor(remaining / 60000);
              const seconds = Math.floor((remaining % 60000) / 1000);
              document.getElementById('countdown-timer').textContent = 
                \`\${minutes.toString().padStart(2, '0')}:\${seconds.toString().padStart(2, '0')}\`;
            }

            updateTimer();
            countdownInterval = setInterval(updateTimer, 1000);
          }

          function openCartModal() {
            updateCartUI();
            if (discountTimerEnd && Date.now() < discountTimerEnd) {
              startCountdownTimer();
            }
            document.getElementById('cart-modal').classList.remove('hidden');
            document.getElementById('cart-modal').classList.add('flex');
          }

          function closeCartModal() {
            document.getElementById('cart-modal').classList.add('hidden');
            document.getElementById('cart-modal').classList.remove('flex');
          }

          function proceedToCheckout() {
            if (cart.length === 0) {
              alert('Your cart is empty!');
              return;
            }
            
            // Redirect to checkout page
            window.location.href = '/checkout';
          }

          function showToast(message) {
            const toast = document.createElement('div');
            toast.className = 'fixed bottom-24 right-8 bg-black text-white px-6 py-3 rounded-full font-bold shadow-2xl z-50 animate-bounce';
            toast.textContent = message;
            document.body.appendChild(toast);
            
            setTimeout(() => {
              toast.remove();
            }, 3000);
          }

          // Initialize cart on page load
          updateCartUI();
        </script>
    </body>
    </html>
  `)
})

// API: Submit enrollment form
app.post('/api/enroll', async (c) => {
  try {
    const { DB } = c.env
    const body = await c.req.json()
    
    // Validate required fields
    const { name, email, phone, course_type, university, year_of_study, message } = body
    
    if (!name || !email || !phone || !course_type) {
      return c.json({ 
        success: false, 
        message: 'Name, email, phone, and course type are required' 
      }, 400)
    }
    
    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return c.json({ 
        success: false, 
        message: 'Invalid email format' 
      }, 400)
    }
    
    // Validate phone format (10 digits)
    const phoneRegex = /^\d{10}$/
    if (!phoneRegex.test(phone.replace(/[^0-9]/g, ''))) {
      return c.json({ 
        success: false, 
        message: 'Phone number must be 10 digits' 
      }, 400)
    }
    
    // Validate course type
    if (!['premium', 'learning-only'].includes(course_type)) {
      return c.json({ 
        success: false, 
        message: 'Invalid course type' 
      }, 400)
    }
    
    // Insert into database
    const result = await DB.prepare(`
      INSERT INTO enrollments (name, email, phone, course_type, university, year_of_study, message)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `).bind(name, email, phone, course_type, university || null, year_of_study || null, message || null).run()
    
    return c.json({ 
      success: true, 
      message: 'Enrollment submitted successfully! We will contact you soon.',
      enrollment_id: result.meta.last_row_id
    })
    
  } catch (error) {
    console.error('Enrollment error:', error)
    return c.json({ 
      success: false, 
      message: 'Failed to submit enrollment. Please try again.' 
    }, 500)
  }
})

// API: Update enrollment status
app.put('/api/enrollments/:id/status', async (c) => {
  try {
    const { DB } = c.env
    const id = c.req.param('id')
    const { status } = await c.req.json()
    
    if (!['pending', 'contacted', 'enrolled', 'rejected'].includes(status)) {
      return c.json({ success: false, message: 'Invalid status' }, 400)
    }
    
    await DB.prepare('UPDATE enrollments SET status = ? WHERE id = ?')
      .bind(status, id)
      .run()
    
    return c.json({ success: true, message: 'Status updated successfully' })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to update status' }, 500)
  }
})

// API: Delete enrollment
app.delete('/api/enrollments/:id', async (c) => {
  try {
    const { DB } = c.env
    const id = c.req.param('id')
    
    await DB.prepare('DELETE FROM enrollments WHERE id = ?')
      .bind(id)
      .run()
    
    return c.json({ success: true, message: 'Enrollment deleted successfully' })
  } catch (error) {
    return c.json({ success: false, message: 'Failed to delete enrollment' }, 500)
  }
})

// API: Get all enrollments (admin view)
app.get('/api/enrollments', async (c) => {
  try {
    const { DB } = c.env
    
    // Get query parameters for filtering
    const status = c.req.query('status') || null
    const limit = parseInt(c.req.query('limit') || '100')
    const offset = parseInt(c.req.query('offset') || '0')
    
    let query = 'SELECT * FROM enrollments'
    const params: any[] = []
    
    if (status && ['pending', 'contacted', 'enrolled', 'rejected'].includes(status)) {
      query += ' WHERE status = ?'
      params.push(status)
    }
    
    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?'
    params.push(limit, offset)
    
    const result = await DB.prepare(query).bind(...params).all()
    
    // Get total count
    const countQuery = status 
      ? 'SELECT COUNT(*) as total FROM enrollments WHERE status = ?'
      : 'SELECT COUNT(*) as total FROM enrollments'
    const countParams = status ? [status] : []
    const countResult = await DB.prepare(countQuery).bind(...countParams).first()
    
    return c.json({
      success: true,
      enrollments: result.results,
      total: countResult?.total || 0,
      limit,
      offset
    })
    
  } catch (error) {
    console.error('Fetch enrollments error:', error)
    return c.json({ 
      success: false, 
      message: 'Failed to fetch enrollments' 
    }, 500)
  }
})

// API: Get enrollment statistics
app.get('/api/stats', async (c) => {
  try {
    const { DB } = c.env
    
    // Get counts by status
    const stats = await DB.prepare(`
      SELECT 
        status,
        COUNT(*) as count,
        course_type,
        COUNT(*) as type_count
      FROM enrollments
      GROUP BY status, course_type
    `).all()
    
    // Get total count
    const total = await DB.prepare('SELECT COUNT(*) as count FROM enrollments').first()
    
    // Get today's count
    const today = await DB.prepare(`
      SELECT COUNT(*) as count 
      FROM enrollments 
      WHERE DATE(created_at) = DATE('now')
    `).first()
    
    return c.json({
      success: true,
      total: total?.count || 0,
      today: today?.count || 0,
      by_status: stats.results
    })
    
  } catch (error) {
    console.error('Stats error:', error)
    return c.json({ 
      success: false, 
      message: 'Failed to fetch statistics' 
    }, 500)
  }
})

// ==================== ANALYTICS API ====================

// API: Get visitor analytics summary
app.get('/api/analytics/summary', async (c) => {
  try {
    const { DB } = c.env
    const daysParam = c.req.query('days') || '7'
    const isAllTime = daysParam === 'all'
    const days = isAllTime ? null : parseInt(daysParam)
    
    // Build WHERE clause
    const whereClause = isAllTime ? '' : `WHERE visit_timestamp >= datetime('now', '-' || ? || ' days')`
    
    // Total visitors
    const totalVisitors = await DB.prepare(`
      SELECT COUNT(*) as count FROM visitor_analytics ${whereClause}
    `).bind(...(isAllTime ? [] : [days])).first()
    
    // Unique visitors (by IP)
    const uniqueVisitors = await DB.prepare(`
      SELECT COUNT(DISTINCT ip_address) as count FROM visitor_analytics ${whereClause}
    `).bind(...(isAllTime ? [] : [days])).first()
    
    // Top countries
    const topCountries = await DB.prepare(`
      SELECT country, COUNT(*) as count 
      FROM visitor_analytics
      ${whereClause}
      GROUP BY country
      ORDER BY count DESC
      LIMIT 10
    `).bind(...(isAllTime ? [] : [days])).all()
    
    // Top pages
    const topPages = await DB.prepare(`
      SELECT page_url, COUNT(*) as count 
      FROM visitor_analytics
      ${whereClause}
      GROUP BY page_url
      ORDER BY count DESC
      LIMIT 10
    `).bind(...(isAllTime ? [] : [days])).all()
    
    // Daily visits trend (limit to last 30 days for all-time view)
    const trendDays = isAllTime ? 30 : days
    const dailyTrend = await DB.prepare(`
      SELECT DATE(visit_timestamp) as date, COUNT(*) as count
      FROM visitor_analytics
      WHERE visit_timestamp >= datetime('now', '-' || ? || ' days')
      GROUP BY DATE(visit_timestamp)
      ORDER BY date DESC
    `).bind(trendDays).all()
    
    return c.json({
      period: isAllTime ? 'all' : `${days} days`,
      total_visitors: totalVisitors?.count || 0,
      unique_visitors: uniqueVisitors?.count || 0,
      top_countries: topCountries.results || [],
      top_pages: topPages.results || [],
      daily_trend: dailyTrend.results || []
    })
  } catch (error) {
    console.error('Analytics summary error:', error)
    return c.json({ error: 'Failed to fetch analytics' }, 500)
  }
})

// API: Get detailed visitor log (admin)
app.get('/api/analytics/visitors', async (c) => {
  try {
    const { DB } = c.env
    const limit = parseInt(c.req.query('limit') || '50')
    const offset = parseInt(c.req.query('offset') || '0')
    
    const result = await DB.prepare(`
      SELECT * FROM visitor_analytics
      ORDER BY visit_timestamp DESC
      LIMIT ? OFFSET ?
    `).bind(limit, offset).all()
    
    const total = await DB.prepare(`
      SELECT COUNT(*) as count FROM visitor_analytics
    `).first()
    
    return c.json({
      visitors: result.results || [],
      total: total?.count || 0,
      limit,
      offset
    })
  } catch (error) {
    return c.json({ error: 'Failed to fetch visitors' }, 500)
  }
})

// API: Get real-time analytics
app.get('/api/analytics/realtime', async (c) => {
  try {
    const { DB } = c.env
    
    // Visitors in last 5 minutes
    const recentVisitors = await DB.prepare(`
      SELECT COUNT(*) as count FROM visitor_analytics
      WHERE visit_timestamp >= datetime('now', '-5 minutes')
    `).first()
    
    // Recent visitor details
    const recentDetails = await DB.prepare(`
      SELECT country, city, page_url, visit_timestamp
      FROM visitor_analytics
      WHERE visit_timestamp >= datetime('now', '-30 minutes')
      ORDER BY visit_timestamp DESC
      LIMIT 20
    `).all()
    
    return c.json({
      active_visitors: recentVisitors?.count || 0,
      recent_visits: recentDetails.results || []
    })
  } catch (error) {
    return c.json({ error: 'Failed to fetch real-time analytics' }, 500)
  }
})

// ==================== RAZORPAY PAYMENT API ====================

// API: Create Razorpay Order with Cart & Discount Support
app.post('/api/payments/create-order', async (c) => {
  try {
    const { DB, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = c.env
    const { name, email, phone, university, year_of_study, cart, amount, original_amount, discount, coupon_code, discount_percentage } = await c.req.json()
    
    // Validate inputs
    if (!name || !email || !phone || !cart || !amount) {
      return c.json({ success: false, message: 'Missing required fields' }, 400)
    }
    
    // Validate phone number
    if (!/^[0-9]{10}$/.test(phone)) {
      return c.json({ success: false, message: 'Invalid phone number. Must be 10 digits' }, 400)
    }
    
    // First, save enrollment data
    const enrollmentPromises = cart.map(item => {
      return DB.prepare(`
        INSERT INTO enrollments (name, email, phone, course_type, university, year_of_study, message, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
      `).bind(
        name,
        email,
        phone,
        item.courseType,
        university || '',
        year_of_study || '',
        `Cart Order - ${item.courseName} - Discount: ${discount_percentage}%`
      ).run()
    })
    
    await Promise.all(enrollmentPromises)
    
    // Create Razorpay order
    const orderData = {
      amount: amount * 100, // Convert to paise
      currency: 'INR',
      receipt: `rcpt_${Date.now()}_${Math.random().toString(36).substring(7)}`,
      notes: {
        email: email,
        phone: phone,
        name: name,
        courses: cart.map(item => item.courseName).join(', '),
        original_amount: original_amount,
        discount: discount,
        coupon_code: coupon_code || '',
        discount_percentage: discount_percentage
      }
    }
    
    const auth = btoa(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`)
    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${auth}`
      },
      body: JSON.stringify(orderData)
    })
    
    if (!response.ok) {
      const error = await response.json()
      console.error('Razorpay order creation failed:', error)
      return c.json({ success: false, message: 'Failed to create payment order', error }, 500)
    }
    
    const order = await response.json()
    
    // Save payment transaction to database
    await DB.prepare(`
      INSERT INTO payment_transactions 
      (enrollment_id, razorpay_order_id, amount, currency, email, phone, description, status, discount_code, discount_amount)
      VALUES (0, ?, ?, ?, ?, ?, ?, 'created', ?, ?)
    `).bind(
      order.id,
      amount * 100, // Store in paise
      'INR',
      email,
      phone,
      `Cart Order - ${cart.map(i => i.courseName).join(', ')}`,
      coupon_code || '',
      discount
    ).run()
    
    return c.json({
      success: true,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency
      },
      key: RAZORPAY_KEY_ID
    })
    
  } catch (error) {
    console.error('Payment order creation error:', error)
    return c.json({ success: false, message: 'Failed to create order', error: error.message }, 500)
  }
})

// API: Verify Payment with Discount Support
app.post('/api/payments/verify', async (c) => {
  try {
    const { DB, RAZORPAY_KEY_SECRET } = c.env
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await c.req.json()
    
    // Verify signature using HMAC SHA256
    const text = `${razorpay_order_id}|${razorpay_payment_id}`
    const encoder = new TextEncoder()
    const data = encoder.encode(text)
    const keyData = encoder.encode(RAZORPAY_KEY_SECRET)
    
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyData,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    )
    
    const signature = await crypto.subtle.sign('HMAC', cryptoKey, data)
    const expectedSignature = Array.from(new Uint8Array(signature))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('')
    
    if (expectedSignature !== razorpay_signature) {
      return c.json({ success: false, message: 'Invalid payment signature' }, 400)
    }
    
    // Update payment status in database
    await DB.prepare(`
      UPDATE payment_transactions 
      SET status = 'success', 
          razorpay_payment_id = ?,
          razorpay_signature = ?,
          updated_at = CURRENT_TIMESTAMP
      WHERE razorpay_order_id = ?
    `).bind(razorpay_payment_id, razorpay_signature, razorpay_order_id).run()
    
    return c.json({
      success: true,
      message: 'Payment verified successfully',
      payment_id: razorpay_payment_id,
      order_id: razorpay_order_id
    })
    
  } catch (error) {
    console.error('Payment verification error:', error)
    return c.json({ success: false, message: 'Payment verification failed', error: error.message }, 500)
  }
})

// API: Create Razorpay Order (Legacy - for enrollment without cart)
app.post('/api/payment/create-order', async (c) => {
  try {
    const { DB, RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET } = c.env
    const { enrollment_id, amount, email, phone, name } = await c.req.json()
    
    // Validate inputs
    if (!enrollment_id || !amount || !email || !phone || !name) {
      return c.json({ success: false, message: 'Missing required fields' }, 400)
    }
    
    // Create Razorpay order
    const orderData = {
      amount: amount * 100, // Convert to paise (₹14,999 = 1499900 paise)
      currency: 'INR',
      receipt: `rcpt_${enrollment_id}_${Date.now()}`,
      notes: {
        enrollment_id: enrollment_id.toString(),
        email: email,
        phone: phone,
        name: name
      }
    }
    
    const auth = btoa(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`)
    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${auth}`
      },
      body: JSON.stringify(orderData)
    })
    
    if (!response.ok) {
      const error = await response.json()
      console.error('Razorpay order creation failed:', error)
      return c.json({ success: false, message: 'Failed to create payment order', error }, 500)
    }
    
    const order = await response.json()
    
    // Save to database
    await DB.prepare(`
      INSERT INTO payment_transactions 
      (enrollment_id, razorpay_order_id, amount, currency, email, phone, description, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, 'created')
    `).bind(
      enrollment_id,
      order.id,
      amount * 100, // Store in paise
      'INR',
      email,
      phone,
      `Course Payment - Enrollment #${enrollment_id}`
    ).run()
    
    return c.json({
      success: true,
      order_id: order.id,
      amount: order.amount,
      currency: order.currency,
      key: RAZORPAY_KEY_ID
    })
    
  } catch (error) {
    console.error('Payment order creation error:', error)
    return c.json({ success: false, message: 'Failed to create order', error: error.message }, 500)
  }
})

// API: Verify Razorpay Payment
app.post('/api/payment/verify', async (c) => {
  try {
    const { DB, RAZORPAY_KEY_SECRET } = c.env
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await c.req.json()
    
    // Verify signature
    const text = `${razorpay_order_id}|${razorpay_payment_id}`
    const encoder = new TextEncoder()
    const keyData = encoder.encode(RAZORPAY_KEY_SECRET)
    const messageData = encoder.encode(text)
    
    const cryptoKey = await crypto.subtle.importKey(
      'raw',
      keyData,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    )
    
    const signature = await crypto.subtle.sign('HMAC', cryptoKey, messageData)
    const hashArray = Array.from(new Uint8Array(signature))
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('')
    
    if (hashHex === razorpay_signature) {
      // Update payment status
      const result = await DB.prepare(`
        UPDATE payment_transactions 
        SET status = 'captured', 
            razorpay_payment_id = ?, 
            razorpay_signature = ?,
            updated_at = CURRENT_TIMESTAMP
        WHERE razorpay_order_id = ?
      `).bind(razorpay_payment_id, razorpay_signature, razorpay_order_id).run()
      
      // Get payment details
      const payment = await DB.prepare(`
        SELECT pt.*, e.name, e.email, e.course_type
        FROM payment_transactions pt
        JOIN enrollments e ON pt.enrollment_id = e.id
        WHERE pt.razorpay_order_id = ?
      `).bind(razorpay_order_id).first()
      
      // Update enrollment status to 'enrolled'
      await DB.prepare(`
        UPDATE enrollments SET status = 'enrolled' WHERE id = ?
      `).bind(payment.enrollment_id).run()
      
      return c.json({
        success: true,
        message: 'Payment verified successfully',
        payment: {
          order_id: razorpay_order_id,
          payment_id: razorpay_payment_id,
          amount: payment.amount / 100, // Convert back to rupees
          status: 'captured'
        }
      })
    } else {
      // Invalid signature
      await DB.prepare(`
        UPDATE payment_transactions 
        SET status = 'failed'
        WHERE razorpay_order_id = ?
      `).bind(razorpay_order_id).run()
      
      return c.json({ success: false, message: 'Invalid payment signature' }, 400)
    }
    
  } catch (error) {
    console.error('Payment verification error:', error)
    return c.json({ success: false, message: 'Payment verification failed', error: error.message }, 500)
  }
})

// API: Get payment details
app.get('/api/payment/:orderId', async (c) => {
  try {
    const { DB } = c.env
    const orderId = c.req.param('orderId')
    
    const payment = await DB.prepare(`
      SELECT pt.*, e.name, e.email, e.phone, e.course_type, e.university
      FROM payment_transactions pt
      JOIN enrollments e ON pt.enrollment_id = e.id
      WHERE pt.razorpay_order_id = ?
    `).bind(orderId).first()
    
    if (!payment) {
      return c.json({ success: false, message: 'Payment not found' }, 404)
    }
    
    return c.json({
      success: true,
      payment: {
        ...payment,
        amount: payment.amount / 100 // Convert to rupees
      }
    })
    
  } catch (error) {
    return c.json({ success: false, message: 'Failed to fetch payment', error: error.message }, 500)
  }
})

// API: Book Demo for K-12 Labs
app.post('/api/book-demo', async (c) => {
  try {
    const body = await c.req.json()
    const { 
      schoolName, 
      board, 
      studentStrength, 
      contactPerson, 
      designation,
      email, 
      phone, 
      location, 
      labs,
      notes,
      selectedDate,
      selectedTime
    } = body

    // Validate required fields
    if (!schoolName || !board || !studentStrength || !contactPerson || !designation || !email || !phone || !location || !selectedDate || !selectedTime) {
      return c.json({ success: false, message: 'All required fields must be filled' }, 400)
    }

    // Generate unique demo ID
    const demoId = 'DEMO-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9).toUpperCase()
    
    // Generate Google Meet link (simulated - in production, use Google Calendar API)
    const meetId = 'pbk-' + Math.random().toString(36).substring(2, 10)
    const meetLink = `https://meet.google.com/${meetId}`
    
    // Create calendar event details
    const eventDate = new Date(selectedDate)
    const eventTitle = `PassionBots K-12 Labs Demo - ${schoolName}`
    const eventDescription = `
Demo Details:
- School: ${schoolName}
- Board: ${board}
- Student Strength: ${studentStrength}
- Contact: ${contactPerson} (${designation})
- Email: ${email}
- Phone: ${phone}
- Location: ${location}
- Interested Labs: ${Array.isArray(labs) ? labs.join(', ') : 'Not specified'}
- Notes: ${notes || 'None'}

Google Meet Link: ${meetLink}
    `.trim()

    // Store in database
    const { DB, RESEND_API_KEY } = c.env
    try {
      if (DB) {
        await DB.prepare(`
          INSERT INTO demo_bookings 
          (demo_id, school_name, board, student_strength, contact_person, designation, 
           email, phone, location, interested_labs, notes, demo_date, demo_time, meet_link, status, notification_sent)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'scheduled', 1)
        `).bind(
          demoId,
          schoolName,
          board,
          studentStrength.toString(),
          contactPerson,
          designation,
          email,
          phone,
          location,
          Array.isArray(labs) ? labs.join(', ') : '',
          notes || '',
          selectedDate,
          selectedTime,
          meetLink
        ).run()
      }
    } catch (dbError) {
      console.error('Database error:', dbError)
    }

    // Send email notifications
    const labsList = Array.isArray(labs) ? labs.join(', ') : 'Not specified'
    const formattedDate = new Date(selectedDate).toLocaleDateString('en-IN', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })

    // Email to client (school)
    const clientEmailHTML = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #1e40af 0%, #7c3aed 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
        .info-box { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; border-left: 4px solid #1e40af; }
        .button { display: inline-block; background: #1e40af; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; margin: 20px 0; }
        .footer { text-align: center; padding: 20px; color: #666; font-size: 12px; }
        h2 { color: #1e40af; margin-top: 0; }
        .highlight { color: #1e40af; font-weight: bold; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🎉 Demo Confirmed!</h1>
            <p style="font-size: 18px; margin: 0;">PassionBots K-12 STEM Labs</p>
        </div>
        <div class="content">
            <h2>Dear ${contactPerson},</h2>
            <p>Thank you for scheduling a demo with PassionBots! We're excited to showcase our K-12 STEM, Robotics, AI & IoT Labs to <strong>${schoolName}</strong>.</p>
            
            <div class="info-box">
                <h3 style="margin-top: 0; color: #1e40af;">📅 Demo Details</h3>
                <p><strong>Demo ID:</strong> ${demoId}</p>
                <p><strong>Date:</strong> ${formattedDate}</p>
                <p><strong>Time:</strong> ${selectedTime}</p>
                <p><strong>Duration:</strong> 45-60 minutes</p>
            </div>

            <div class="info-box">
                <h3 style="margin-top: 0; color: #7c3aed;">🎥 Join the Meeting</h3>
                <p>Click the button below to join via Google Meet:</p>
                <a href="${meetLink}" class="button">Join Google Meet</a>
                <p style="font-size: 12px; color: #666;">Or copy this link: ${meetLink}</p>
            </div>

            <div class="info-box">
                <h3 style="margin-top: 0; color: #059669;">🔬 Interested Labs</h3>
                <p>${labsList}</p>
            </div>

            <h3>What to Expect:</h3>
            <ul>
                <li>✅ Complete lab tour with live demonstrations</li>
                <li>✅ NEP 2020 aligned curriculum overview</li>
                <li>✅ Hardware kits and equipment showcase</li>
                <li>✅ Teacher training program details</li>
                <li>✅ Pricing and implementation timeline</li>
                <li>✅ Q&A session</li>
            </ul>

            <p><strong>Need to reschedule?</strong> Please contact us at least 24 hours in advance.</p>
        </div>
        <div class="footer">
            <p><strong>PassionBots - Building Future-Ready Schools</strong></p>
            <p>📧 info@passion3dworld.com | 📱 +91 91373 61474</p>
            <p>🌐 www.passionbots.in</p>
        </div>
    </div>
</body>
</html>
    `

    // Email to admin (PassionBots team)
    const adminEmailHTML = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 700px; margin: 0 auto; padding: 20px; }
        .header { background: #1e40af; color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f9fafb; padding: 20px; }
        .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin: 20px 0; }
        .info-item { background: white; padding: 15px; border-radius: 5px; border-left: 3px solid #1e40af; }
        .label { color: #666; font-size: 12px; text-transform: uppercase; margin-bottom: 5px; }
        .value { color: #1e40af; font-weight: bold; font-size: 16px; }
        .button { display: inline-block; background: #059669; color: white; padding: 10px 25px; text-decoration: none; border-radius: 5px; margin: 10px 5px; }
        .alert { background: #fef3c7; border-left: 4px solid #f59e0b; padding: 15px; margin: 20px 0; border-radius: 5px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1 style="margin: 0;">🆕 New Demo Booking</h1>
            <p style="margin: 5px 0 0 0;">K-12 Labs Demo Request</p>
        </div>
        <div class="content">
            <div class="alert">
                <strong>⏰ Action Required:</strong> A new demo has been scheduled. Please review and confirm.
            </div>

            <h3>📋 Demo Information</h3>
            <div class="info-grid">
                <div class="info-item">
                    <div class="label">Demo ID</div>
                    <div class="value">${demoId}</div>
                </div>
                <div class="info-item">
                    <div class="label">Status</div>
                    <div class="value" style="color: #059669;">SCHEDULED</div>
                </div>
                <div class="info-item">
                    <div class="label">Date</div>
                    <div class="value">${formattedDate}</div>
                </div>
                <div class="info-item">
                    <div class="label">Time</div>
                    <div class="value">${selectedTime}</div>
                </div>
            </div>

            <h3>🏫 School Details</h3>
            <div class="info-grid">
                <div class="info-item">
                    <div class="label">School Name</div>
                    <div class="value">${schoolName}</div>
                </div>
                <div class="info-item">
                    <div class="label">Board</div>
                    <div class="value">${board}</div>
                </div>
                <div class="info-item">
                    <div class="label">Student Strength</div>
                    <div class="value">${studentStrength}</div>
                </div>
                <div class="info-item">
                    <div class="label">Location</div>
                    <div class="value">${location}</div>
                </div>
            </div>

            <h3>👤 Contact Person</h3>
            <div class="info-grid">
                <div class="info-item">
                    <div class="label">Name</div>
                    <div class="value">${contactPerson}</div>
                </div>
                <div class="info-item">
                    <div class="label">Designation</div>
                    <div class="value">${designation}</div>
                </div>
                <div class="info-item">
                    <div class="label">Email</div>
                    <div class="value" style="font-size: 14px;">${email}</div>
                </div>
                <div class="info-item">
                    <div class="label">Phone</div>
                    <div class="value">${phone}</div>
                </div>
            </div>

            <h3>🔬 Interested Labs</h3>
            <div style="background: white; padding: 15px; border-radius: 5px; margin: 10px 0;">
                <p style="margin: 0; font-weight: bold; color: #1e40af;">${labsList}</p>
            </div>

            ${notes ? `
            <h3>📝 Additional Notes</h3>
            <div style="background: white; padding: 15px; border-radius: 5px; margin: 10px 0;">
                <p style="margin: 0;">${notes}</p>
            </div>
            ` : ''}

            <h3>🎥 Meeting Link</h3>
            <div style="background: white; padding: 15px; border-radius: 5px; margin: 10px 0;">
                <a href="${meetLink}" style="color: #1e40af; word-break: break-all;">${meetLink}</a>
            </div>

            <div style="text-align: center; margin: 30px 0;">
                <a href="${meetLink}" class="button">Join Google Meet</a>
                <a href="https://passionbots-internship.pages.dev/admin/demos" class="button" style="background: #1e40af;">View in Admin Dashboard</a>
            </div>

            <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;">
            
            <p style="font-size: 12px; color: #666; text-align: center;">
                This is an automated notification from PassionBots K-12 Labs Demo Booking System<br>
                Received at: ${new Date().toLocaleString('en-IN')}
            </p>
        </div>
    </div>
</body>
</html>
    `

    // Send emails via Resend API
    try {
      if (RESEND_API_KEY) {
        // Send to client
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${RESEND_API_KEY}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            from: 'PassionBots K-12 Labs <noreply@passion3dworld.com>',
            to: [email],
            subject: `Demo Confirmed - ${formattedDate} at ${selectedTime} | PassionBots`,
            html: clientEmailHTML
          })
        })

        // Send to admin
        await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${RESEND_API_KEY}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            from: 'PassionBots Demo Notifications <noreply@passion3dworld.com>',
            to: ['info@passion3dworld.com'],
            subject: `🆕 New Demo Booking - ${schoolName} | ${demoId}`,
            html: adminEmailHTML,
            reply_to: email
          })
        })
      }
    } catch (emailError) {
      console.error('Email error (non-critical):', emailError)
    }

    return c.json({
      success: true,
      message: 'Demo scheduled successfully!',
      data: {
        demoId,
        meetLink,
        eventTitle,
        eventDescription,
        scheduledFor: `${selectedDate} at ${selectedTime}`
      }
    })

  } catch (error) {
    console.error('Demo booking error:', error)
    return c.json({ 
      success: false, 
      message: 'Failed to schedule demo', 
      error: error.message 
    }, 500)
  }
})

// API: Get all demo bookings (admin)
app.get('/api/admin/demos', async (c) => {
  try {
    const { DB } = c.env
    const status = c.req.query('status') || null
    const limit = parseInt(c.req.query('limit') || '100')
    
    let query = 'SELECT * FROM demo_bookings'
    const params = []
    
    if (status) {
      query += ' WHERE status = ?'
      params.push(status)
    }
    
    query += ' ORDER BY created_at DESC LIMIT ?'
    params.push(limit)
    
    const result = await DB.prepare(query).bind(...params).all()
    
    return c.json({
      success: true,
      data: result.results,
      count: result.results.length
    })
  } catch (error) {
    console.error('Error fetching demos:', error)
    return c.json({ success: false, message: 'Failed to fetch demos', error: error.message }, 500)
  }
})

// API: Get single demo booking (admin)
app.get('/api/admin/demos/:demoId', async (c) => {
  try {
    const { DB } = c.env
    const demoId = c.req.param('demoId')
    
    const result = await DB.prepare('SELECT * FROM demo_bookings WHERE demo_id = ?')
      .bind(demoId)
      .first()
    
    if (!result) {
      return c.json({ success: false, message: 'Demo not found' }, 404)
    }
    
    return c.json({
      success: true,
      data: result
    })
  } catch (error) {
    console.error('Error fetching demo:', error)
    return c.json({ success: false, message: 'Failed to fetch demo', error: error.message }, 500)
  }
})

// API: Update demo booking status (admin)
app.patch('/api/admin/demos/:demoId', async (c) => {
  try {
    const { DB } = c.env
    const demoId = c.req.param('demoId')
    const body = await c.req.json()
    const { status, notes } = body
    
    // Validate status
    const validStatuses = ['scheduled', 'completed', 'cancelled', 'rescheduled']
    if (status && !validStatuses.includes(status)) {
      return c.json({ success: false, message: 'Invalid status' }, 400)
    }
    
    let query = 'UPDATE demo_bookings SET '
    const updates = []
    const params = []
    
    if (status) {
      updates.push('status = ?')
      params.push(status)
    }
    
    if (notes !== undefined) {
      updates.push('notes = ?')
      params.push(notes)
    }
    
    if (updates.length === 0) {
      return c.json({ success: false, message: 'No fields to update' }, 400)
    }
    
    query += updates.join(', ') + ' WHERE demo_id = ?'
    params.push(demoId)
    
    await DB.prepare(query).bind(...params).run()
    
    return c.json({
      success: true,
      message: 'Demo updated successfully'
    })
  } catch (error) {
    console.error('Error updating demo:', error)
    return c.json({ success: false, message: 'Failed to update demo', error: error.message }, 500)
  }
})

// API: Delete demo booking (admin)
app.delete('/api/admin/demos/:demoId', async (c) => {
  try {
    const { DB } = c.env
    const demoId = c.req.param('demoId')
    
    await DB.prepare('DELETE FROM demo_bookings WHERE demo_id = ?')
      .bind(demoId)
      .run()
    
    return c.json({
      success: true,
      message: 'Demo deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting demo:', error)
    return c.json({ success: false, message: 'Failed to delete demo', error: error.message }, 500)
  }
})

// API: Get demo statistics (admin)
app.get('/api/admin/demos/stats/overview', async (c) => {
  try {
    const { DB } = c.env
    
    const totalResult = await DB.prepare('SELECT COUNT(*) as total FROM demo_bookings').first()
    const scheduledResult = await DB.prepare('SELECT COUNT(*) as count FROM demo_bookings WHERE status = "scheduled"').first()
    const completedResult = await DB.prepare('SELECT COUNT(*) as count FROM demo_bookings WHERE status = "completed"').first()
    const cancelledResult = await DB.prepare('SELECT COUNT(*) as count FROM demo_bookings WHERE status = "cancelled"').first()
    
    // Get today's demos
    const today = new Date().toDateString()
    const todayResult = await DB.prepare('SELECT COUNT(*) as count FROM demo_bookings WHERE demo_date = ?')
      .bind(today)
      .first()
    
    // Get this week's demos
    const weekAgo = new Date()
    weekAgo.setDate(weekAgo.getDate() - 7)
    const weekAgoString = weekAgo.toDateString()
    const weekResult = await DB.prepare('SELECT COUNT(*) as count FROM demo_bookings WHERE created_at >= ?')
      .bind(weekAgoString)
      .first()
    
    return c.json({
      success: true,
      data: {
        total: totalResult.total || 0,
        scheduled: scheduledResult.count || 0,
        completed: completedResult.count || 0,
        cancelled: cancelledResult.count || 0,
        today: todayResult.count || 0,
        thisWeek: weekResult.count || 0
      }
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return c.json({ success: false, message: 'Failed to fetch stats', error: error.message }, 500)
  }
})

// API: Get all payments (admin)
app.get('/api/payments', async (c) => {
  try {
    const { DB } = c.env
    const status = c.req.query('status') || null
    const limit = parseInt(c.req.query('limit') || '50')
    
    let query = `
      SELECT pt.*, e.name, e.email, e.phone, e.course_type
      FROM payment_transactions pt
      JOIN enrollments e ON pt.enrollment_id = e.id
    `
    const params = []
    
    if (status) {
      query += ' WHERE pt.status = ?'
      params.push(status)
    }
    
    query += ' ORDER BY pt.created_at DESC LIMIT ?'
    params.push(limit)
    
    const result = await DB.prepare(query).bind(...params).all()
    
    // Convert amounts to rupees
    const payments = (result.results || []).map(p => ({
      ...p,
      amount: p.amount / 100
    }))
    
    return c.json({
      success: true,
      payments,
      total: payments.length
    })
    
  } catch (error) {
    return c.json({ success: false, message: 'Failed to fetch payments', error: error.message }, 500)
  }
})

// Payment Success Page
// Checkout Page
app.get('/checkout', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Checkout - PassionBots</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
        <script>
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'passion-dark': '#0a0e27',
                  'passion-blue': '#1a237e',
                  'passion-yellow': '#ffd700'
                }
              }
            }
          }
        </script>
    </head>
    <body class="bg-gray-50">
        <!-- Navigation -->
        <nav class="bg-passion-dark border-b-4 border-passion-yellow">
            <div class="container mx-auto px-6 py-4">
                <div class="flex items-center justify-between">
                    <a href="/" class="text-2xl font-black text-white">
                        <span class="text-passion-yellow">Passion</span>Bots
                    </a>
                    <a href="/" class="text-white hover:text-passion-yellow transition-colors">
                        <i class="fas fa-arrow-left mr-2"></i>Back to Home
                    </a>
                </div>
            </div>
        </nav>

        <div class="container mx-auto px-6 py-12 max-w-6xl">
            <h1 class="text-4xl font-black text-gray-800 mb-8 text-center">
                <i class="fas fa-credit-card text-passion-yellow mr-3"></i>Checkout
            </h1>

            <!-- 30-Minute Discount Timer -->
            <div id="discount-timer-banner" class="bg-gradient-to-r from-red-500 to-orange-500 text-white p-6 rounded-2xl mb-8 shadow-xl">
                <div class="flex items-center justify-center gap-4">
                    <div class="text-5xl animate-bounce">⏰</div>
                    <div class="text-center">
                        <h3 class="text-2xl font-black mb-1">🎉 Limited Time: 15% OFF!</h3>
                        <p class="text-lg">Time remaining: <span id="checkout-timer" class="font-black text-yellow-300 text-2xl">30:00</span></p>
                        <p class="text-sm mt-1 opacity-90">Auto-applied at checkout with code <span class="bg-white text-red-500 px-2 py-1 rounded font-black">QUICK15</span></p>
                    </div>
                    <div class="text-5xl animate-bounce">🎁</div>
                </div>
            </div>

            <div class="grid md:grid-cols-2 gap-8">
                <!-- Order Summary -->
                <div>
                    <div class="bg-white rounded-2xl shadow-xl p-8">
                        <h2 class="text-2xl font-black text-gray-800 mb-6 flex items-center">
                            <i class="fas fa-shopping-bag text-passion-yellow mr-3"></i>Order Summary
                        </h2>
                        
                        <div id="checkout-items-container" class="space-y-4 mb-6">
                            <!-- Cart items will be inserted here -->
                        </div>

                        <div class="border-t-2 border-gray-200 pt-6 space-y-3">
                            <div class="flex justify-between text-lg">
                                <span class="text-gray-600">Subtotal:</span>
                                <span class="font-bold" id="checkout-subtotal">₹0</span>
                            </div>
                            <div id="checkout-discount-row" class="flex justify-between text-lg text-green-600">
                                <span>Discount (15% with QUICK15):</span>
                                <span class="font-bold" id="checkout-discount">-₹0</span>
                            </div>
                            <div class="flex justify-between text-2xl font-black border-t-2 border-gray-200 pt-3">
                                <span>Total:</span>
                                <span class="text-passion-yellow" id="checkout-total">₹0</span>
                            </div>
                        </div>

                        <!-- Coupon Code Input -->
                        <div class="mt-6 p-4 bg-green-50 border-2 border-green-500 rounded-xl">
                            <div class="flex items-center gap-2 mb-2">
                                <i class="fas fa-check-circle text-green-600 text-xl"></i>
                                <span class="font-bold text-green-700">Discount Code Applied: QUICK15</span>
                            </div>
                            <p class="text-sm text-gray-600">You're saving 15% on your order! 🎉</p>
                        </div>
                    </div>
                </div>

                <!-- Billing Details Form -->
                <div>
                    <div class="bg-white rounded-2xl shadow-xl p-8">
                        <h2 class="text-2xl font-black text-gray-800 mb-6 flex items-center">
                            <i class="fas fa-user text-passion-yellow mr-3"></i>Billing Details
                        </h2>
                        
                        <form id="checkout-form" class="space-y-5">
                            <div>
                                <label class="block text-sm font-bold mb-2 text-gray-800">Full Name *</label>
                                <input type="text" name="name" required 
                                       class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-passion-yellow outline-none"
                                       placeholder="Enter your full name">
                            </div>
                            
                            <div>
                                <label class="block text-sm font-bold mb-2 text-gray-800">Email Address *</label>
                                <input type="email" name="email" required 
                                       class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-passion-yellow outline-none"
                                       placeholder="your.email@example.com">
                            </div>
                            
                            <div>
                                <label class="block text-sm font-bold mb-2 text-gray-800">Phone Number *</label>
                                <input type="tel" name="phone" required pattern="[0-9]{10}"
                                       class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-passion-yellow outline-none"
                                       placeholder="9876543210">
                            </div>
                            
                            <div>
                                <label class="block text-sm font-bold mb-2 text-gray-800">University/College</label>
                                <input type="text" name="university"
                                       class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-passion-yellow outline-none"
                                       placeholder="e.g., VIT, BITS Pilani...">
                            </div>

                            <div>
                                <label class="block text-sm font-bold mb-2 text-gray-800">Year of Study</label>
                                <select name="year_of_study" 
                                        class="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-passion-yellow outline-none bg-white">
                                    <option value="">Choose...</option>
                                    <option value="1st">1st Year</option>
                                    <option value="2nd">2nd Year</option>
                                    <option value="3rd">3rd Year</option>
                                    <option value="4th">4th Year</option>
                                    <option value="graduated">Graduated</option>
                                </select>
                            </div>
                            
                            <button type="submit" 
                                    class="w-full bg-passion-yellow hover:bg-yellow-400 text-black font-black py-4 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-xl">
                                <i class="fas fa-lock mr-2"></i>Pay Now with Razorpay
                            </button>

                            <p class="text-center text-sm text-gray-500 mt-4">
                                <i class="fas fa-shield-alt text-green-500 mr-1"></i>Secure payment powered by Razorpay
                            </p>
                        </form>
                    </div>

                    <!-- Security Badges -->
                    <div class="mt-6 flex items-center justify-center gap-6 text-gray-500 text-sm">
                        <div class="flex items-center gap-2">
                            <i class="fas fa-lock text-green-500"></i>
                            <span>SSL Secured</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <i class="fas fa-shield-alt text-blue-500"></i>
                            <span>Safe Payment</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <i class="fas fa-credit-card text-orange-500"></i>
                            <span>Multiple Options</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <script>
          // Load cart data
          let cart = JSON.parse(localStorage.getItem('passionbots_cart')) || [];
          let discountTimerEnd = localStorage.getItem('passionbots_timer_end');
          let countdownInterval = null;

          // Redirect if cart is empty
          if (cart.length === 0) {
            alert('Your cart is empty!');
            window.location.href = '/';
          }

          // Calculate totals
          function calculateTotals() {
            const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
            const isDiscountValid = discountTimerEnd && Date.now() < discountTimerEnd;
            const discount = isDiscountValid ? Math.round(subtotal * 0.15) : 0;
            const total = subtotal - discount;
            
            return { subtotal, discount, total, isDiscountValid };
          }

          // Display cart items
          function displayCart() {
            const container = document.getElementById('checkout-items-container');
            const { subtotal, discount, total, isDiscountValid } = calculateTotals();
            
            container.innerHTML = cart.map(item => \`
              <div class="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div class="flex-1">
                  <h4 class="font-black text-lg">\${item.courseName}</h4>
                  <p class="text-sm text-gray-600">\${item.courseType === 'premium' ? 'With Hardware Kit' : 'Learning-Only'}</p>
                </div>
                <span class="text-xl font-black text-passion-yellow">₹\${item.price.toLocaleString('en-IN')}</span>
              </div>
            \`).join('');

            document.getElementById('checkout-subtotal').textContent = '₹' + subtotal.toLocaleString('en-IN');
            document.getElementById('checkout-discount').textContent = '-₹' + discount.toLocaleString('en-IN');
            document.getElementById('checkout-total').textContent = '₹' + total.toLocaleString('en-IN');

            // Show/hide discount
            const discountRow = document.getElementById('checkout-discount-row');
            if (!isDiscountValid) {
              discountRow.classList.add('hidden');
              document.getElementById('discount-timer-banner').classList.add('opacity-50');
            }
          }

          // Countdown timer
          function startCountdownTimer() {
            if (countdownInterval) clearInterval(countdownInterval);

            function updateTimer() {
              if (!discountTimerEnd) return;
              
              const remaining = discountTimerEnd - Date.now();
              if (remaining <= 0) {
                document.getElementById('checkout-timer').textContent = 'EXPIRED';
                document.getElementById('discount-timer-banner').classList.add('opacity-50');
                clearInterval(countdownInterval);
                localStorage.removeItem('passionbots_timer_end');
                displayCart();
                return;
              }

              const minutes = Math.floor(remaining / 60000);
              const seconds = Math.floor((remaining % 60000) / 1000);
              document.getElementById('checkout-timer').textContent = 
                \`\${minutes.toString().padStart(2, '0')}:\${seconds.toString().padStart(2, '0')}\`;
            }

            updateTimer();
            countdownInterval = setInterval(updateTimer, 1000);
          }

          // Initialize
          displayCart();
          if (discountTimerEnd && Date.now() < discountTimerEnd) {
            startCountdownTimer();
          }

          // Handle checkout form submission
          document.getElementById('checkout-form').addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(e.target);
            const { subtotal, discount, total, isDiscountValid } = calculateTotals();
            
            // Prepare order data
            const orderData = {
              name: formData.get('name'),
              email: formData.get('email'),
              phone: formData.get('phone'),
              university: formData.get('university') || '',
              year_of_study: formData.get('year_of_study') || '',
              cart: cart,
              amount: total,
              original_amount: subtotal,
              discount: discount,
              coupon_code: isDiscountValid ? 'QUICK15' : '',
              discount_percentage: isDiscountValid ? 15 : 0
            };

            try {
              // Create Razorpay order
              const response = await fetch('/api/payments/create-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(orderData)
              });

              const result = await response.json();
              
              if (!result.success) {
                alert('Error creating order: ' + result.message);
                return;
              }

              // Open Razorpay checkout
              const options = {
                key: '${c.env.RAZORPAY_KEY_ID || 'rzp_live_3WFxp3SIFLrIj9'}',
                amount: result.order.amount,
                currency: result.order.currency,
                name: 'PassionBots',
                description: cart.map(item => item.courseName).join(', '),
                order_id: result.order.id,
                prefill: {
                  name: orderData.name,
                  email: orderData.email,
                  contact: orderData.phone
                },
                theme: {
                  color: '#ffd700'
                },
                handler: function(response) {
                  // Payment successful
                  verifyPayment(response, result.order.id);
                }
              };

              const razorpay = new Razorpay(options);
              razorpay.open();
              
            } catch (error) {
              console.error('Checkout error:', error);
              alert('An error occurred during checkout. Please try again.');
            }
          });

          // Verify payment
          async function verifyPayment(razorpayResponse, orderId) {
            try {
              const response = await fetch('/api/payments/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  razorpay_order_id: razorpayResponse.razorpay_order_id,
                  razorpay_payment_id: razorpayResponse.razorpay_payment_id,
                  razorpay_signature: razorpayResponse.razorpay_signature
                })
              });

              const result = await response.json();
              
              if (result.success) {
                // Clear cart and redirect to success page
                localStorage.removeItem('passionbots_cart');
                localStorage.removeItem('passionbots_timer_end');
                window.location.href = \`/payment/success?order_id=\${razorpayResponse.razorpay_order_id}&payment_id=\${razorpayResponse.razorpay_payment_id}\`;
              } else {
                alert('Payment verification failed: ' + result.message);
              }
            } catch (error) {
              console.error('Verification error:', error);
              alert('Payment verification failed. Please contact support.');
            }
          }
        </script>
    </body>
    </html>
  `)
})

app.get('/payment/success', (c) => {
  const orderId = c.req.query('order_id') || ''
  const paymentId = c.req.query('payment_id') || ''
  
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Payment Successful - PassionBots</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    </head>
    <body class="bg-gray-50">
        <div class="min-h-screen flex items-center justify-center p-6">
            <div class="max-w-2xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden">
                <!-- Success Header -->
                <div class="bg-gradient-to-r from-green-400 to-green-600 p-12 text-center">
                    <div class="inline-block bg-white rounded-full p-6 mb-6">
                        <i class="fas fa-check-circle text-6xl text-green-500"></i>
                    </div>
                    <h1 class="text-4xl font-black text-white mb-2">Payment Successful!</h1>
                    <p class="text-xl text-white opacity-90">Thank you for your payment</p>
                </div>
                
                <!-- Content -->
                <div class="p-8">
                    <div class="bg-gray-50 rounded-lg p-6 mb-6">
                        <h3 class="text-lg font-bold text-gray-800 mb-4">Payment Details</h3>
                        <div class="space-y-3">
                            <div class="flex justify-between">
                                <span class="text-gray-600">Order ID:</span>
                                <span class="font-mono text-sm text-gray-800">${orderId}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Payment ID:</span>
                                <span class="font-mono text-sm text-gray-800">${paymentId}</span>
                            </div>
                            <div class="flex justify-between">
                                <span class="text-gray-600">Status:</span>
                                <span class="text-green-600 font-bold">✅ PAID</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="bg-yellow-50 border-l-4 border-yellow-500 p-6 mb-6">
                        <h3 class="text-lg font-bold text-gray-800 mb-3">What's Next?</h3>
                        <ol class="space-y-2 text-gray-700">
                            <li class="flex items-start">
                                <span class="inline-block w-6 h-6 bg-yellow-500 text-white rounded-full text-center text-sm font-bold mr-3 flex-shrink-0">1</span>
                                <span>Check your email for payment receipt and course access details</span>
                            </li>
                            <li class="flex items-start">
                                <span class="inline-block w-6 h-6 bg-yellow-500 text-white rounded-full text-center text-sm font-bold mr-3 flex-shrink-0">2</span>
                                <span>Our team will contact you within 24 hours via WhatsApp</span>
                            </li>
                            <li class="flex items-start">
                                <span class="inline-block w-6 h-6 bg-yellow-500 text-white rounded-full text-center text-sm font-bold mr-3 flex-shrink-0">3</span>
                                <span>You'll receive course login credentials 2 days before batch starts</span>
                            </li>
                            <li class="flex items-start">
                                <span class="inline-block w-6 h-6 bg-yellow-500 text-white rounded-full text-center text-sm font-bold mr-3 flex-shrink-0">4</span>
                                <span>Join our orientation session on 8th January 2026</span>
                            </li>
                        </ol>
                    </div>
                    
                    <div class="flex flex-col sm:flex-row gap-4">
                        <a href="/" class="flex-1 bg-yellow-500 text-black text-center py-4 rounded-lg font-bold hover:bg-yellow-400 transition">
                            <i class="fas fa-home mr-2"></i>Back to Home
                        </a>
                        <a href="https://wa.me/919137361474?text=Hi!%20I%20just%20completed%20my%20payment.%20Order%20ID:%20${orderId}" 
                           class="flex-1 bg-green-500 text-white text-center py-4 rounded-lg font-bold hover:bg-green-600 transition">
                            <i class="fab fa-whatsapp mr-2"></i>Contact Support
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </body>
    </html>
  `)
})

// Admin Dashboard Route
// Gallery Page - Our Journey
app.get('/gallery', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Our Journey - PassionBots Gallery</title>
        <meta name="description" content="Experience PassionBots journey through our gallery of events, workshops, projects, and achievements.">
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <style>
            .gallery-item {
                position: relative;
                overflow: hidden;
                cursor: pointer;
                transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            }
            .gallery-item:hover {
                transform: scale(1.03);
                z-index: 10;
            }
            .gallery-item img {
                transition: transform 0.6s ease;
            }
            .gallery-item:hover img {
                transform: scale(1.1);
            }
            .gallery-overlay {
                position: absolute;
                bottom: 0;
                left: 0;
                right: 0;
                background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 50%, transparent 100%);
                transform: translateY(100%);
                transition: transform 0.4s ease;
                padding: 20px;
            }
            .gallery-item:hover .gallery-overlay {
                transform: translateY(0);
            }
            .lightbox {
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.95);
                z-index: 9999;
                animation: fadeIn 0.3s ease;
            }
            .lightbox.active {
                display: flex;
            }
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            .filter-btn.active {
                background: linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%);
                color: #000;
            }
            .masonry-grid {
                column-count: 3;
                column-gap: 1.5rem;
            }
            @media (max-width: 1024px) {
                .masonry-grid {
                    column-count: 2;
                }
            }
            @media (max-width: 640px) {
                .masonry-grid {
                    column-count: 1;
                }
            }
            .masonry-item {
                break-inside: avoid;
                margin-bottom: 1.5rem;
            }
        </style>
    </head>
    <body class="bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
        
        <!-- Navigation -->
        <nav class="fixed top-0 left-0 right-0 z-50 bg-black bg-opacity-90 backdrop-blur-lg border-b border-yellow-500">
            <div class="container mx-auto px-6 py-4">
                <div class="flex items-center justify-between">
                    <a href="/" class="flex items-center space-x-3">
                        <div class="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                            <i class="fas fa-robot text-2xl text-black"></i>
                        </div>
                        <span class="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
                            PassionBots
                        </span>
                    </a>
                    
                    <div class="hidden md:flex items-center space-x-8">
                        <a href="/" class="text-gray-300 hover:text-yellow-500 transition-colors">Home</a>
                        <a href="/gallery" class="text-yellow-500 font-bold">Gallery</a>
                        <a href="/ros2-course" class="text-gray-300 hover:text-yellow-500 transition-colors">ROS 2</a>
                        <a href="/drone-course" class="text-gray-300 hover:text-yellow-500 transition-colors">Drones</a>
                        <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20know%20about%20PassionBots%20courses.%20Please%20share%20details!" 
                           class="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black px-6 py-2 rounded-full font-bold hover:shadow-lg hover:shadow-yellow-500/50 transition-all">
                            Enroll Now
                        </a>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="pt-32 pb-20 px-6">
            <div class="container mx-auto text-center">
                <h1 class="text-6xl md:text-7xl font-extrabold mb-6">
                    <span class="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 bg-clip-text text-transparent">
                        Our Journey
                    </span>
                </h1>
                <p class="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
                    Explore the moments that define PassionBots - from groundbreaking workshops to inspiring student achievements
                </p>
                
                <!-- Category Filters -->
                <div class="flex flex-wrap justify-center gap-4 mb-16">
                    <button onclick="filterGallery('all')" class="filter-btn active px-6 py-3 rounded-full font-semibold transition-all hover:scale-105 bg-gray-800 text-white">
                        <i class="fas fa-th mr-2"></i>All Photos
                    </button>
                    <button onclick="filterGallery('events')" class="filter-btn px-6 py-3 rounded-full font-semibold transition-all hover:scale-105 bg-gray-800 text-white">
                        <i class="fas fa-calendar-alt mr-2"></i>Events
                    </button>
                    <button onclick="filterGallery('workshops')" class="filter-btn px-6 py-3 rounded-full font-semibold transition-all hover:scale-105 bg-gray-800 text-white">
                        <i class="fas fa-users-cog mr-2"></i>Workshops
                    </button>
                    <button onclick="filterGallery('projects')" class="filter-btn px-6 py-3 rounded-full font-semibold transition-all hover:scale-105 bg-gray-800 text-white">
                        <i class="fas fa-project-diagram mr-2"></i>Projects
                    </button>
                    <button onclick="filterGallery('team')" class="filter-btn px-6 py-3 rounded-full font-semibold transition-all hover:scale-105 bg-gray-800 text-white">
                        <i class="fas fa-users mr-2"></i>Team
                    </button>
                    <button onclick="filterGallery('awards')" class="filter-btn px-6 py-3 rounded-full font-semibold transition-all hover:scale-105 bg-gray-800 text-white">
                        <i class="fas fa-trophy mr-2"></i>Awards
                    </button>
                </div>
            </div>
        </section>

        <!-- Gallery Grid -->
        <section class="pb-20 px-6">
            <div class="container mx-auto">
                <div id="gallery-container" class="masonry-grid">
                    <!-- Gallery items will be dynamically added here -->
                </div>
                
                <!-- Empty State -->
                <div id="empty-state" class="hidden text-center py-20">
                    <i class="fas fa-images text-6xl text-gray-700 mb-4"></i>
                    <p class="text-xl text-gray-500">No images found in this category</p>
                </div>
            </div>
        </section>

        <!-- Lightbox -->
        <div id="lightbox" class="lightbox items-center justify-center">
            <button onclick="closeLightbox()" class="absolute top-8 right-8 text-white text-4xl hover:text-yellow-500 transition-colors z-50">
                <i class="fas fa-times"></i>
            </button>
            <button onclick="previousImage()" class="absolute left-8 top-1/2 -translate-y-1/2 text-white text-5xl hover:text-yellow-500 transition-colors z-50">
                <i class="fas fa-chevron-left"></i>
            </button>
            <button onclick="nextImage()" class="absolute right-8 top-1/2 -translate-y-1/2 text-white text-5xl hover:text-yellow-500 transition-colors z-50">
                <i class="fas fa-chevron-right"></i>
            </button>
            <div class="max-w-7xl max-h-screen p-8">
                <img id="lightbox-img" src="" alt="" class="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl">
                <div id="lightbox-info" class="text-center mt-6">
                    <h3 id="lightbox-title" class="text-2xl font-bold text-yellow-500 mb-2"></h3>
                    <p id="lightbox-description" class="text-gray-400"></p>
                </div>
            </div>
        </div>

        <!-- CTA Section -->
        <section class="py-20 px-6">
            <div class="container mx-auto">
                <div class="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-3xl p-12 text-center">
                    <h2 class="text-4xl md:text-5xl font-bold text-black mb-6">
                        Ready to Be Part of Our Journey?
                    </h2>
                    <p class="text-xl text-black opacity-90 mb-8 max-w-2xl mx-auto">
                        Join thousands of students who've transformed their careers through PassionBots
                    </p>
                    <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20join%20the%20PassionBots%20journey.%20Please%20share%20enrollment%20details!" 
                       class="inline-block bg-black text-yellow-500 px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-900 transition-all hover:scale-105">
                        <i class="fab fa-whatsapp mr-2"></i>Start Your Journey Today
                    </a>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-black border-t border-gray-800 py-12 px-6">
            <div class="container mx-auto">
                <div class="text-center space-y-6">
                    <div class="flex justify-center space-x-6">
                        <a href="tel:+919137361474" class="text-gray-400 hover:text-yellow-500 transition-colors">
                            <i class="fas fa-phone mr-2"></i>+91 91373 61474
                        </a>
                        <a href="mailto:info@passionbots.in" class="text-gray-400 hover:text-yellow-500 transition-colors">
                            <i class="fas fa-envelope mr-2"></i>info@passionbots.in
                        </a>
                        <a href="https://www.passionbots.in" target="_blank" class="text-gray-400 hover:text-yellow-500 transition-colors">
                            <i class="fas fa-globe mr-2"></i>www.passionbots.in
                        </a>
                    </div>
                    <div class="border-t border-gray-800 pt-6">
                        <p class="text-gray-400">&copy; 2026 PassionBots. All rights reserved. | <span class="text-yellow-500 font-bold">Building Future Robotics Engineers</span></p>
                    </div>
                </div>
            </div>
        </footer>

        <script>
            // Gallery Data - REPLACE WITH YOUR ACTUAL IMAGE URLs FROM GOOGLE DRIVE
            // To add your images: Share each image from Google Drive and use direct links
            const galleryData = [
                // Events
                {
                    id: 1,
                    category: 'events',
                    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
                    title: 'Tech Summit 2025',
                    description: 'Our annual robotics and IoT technology summit'
                },
                {
                    id: 2,
                    category: 'events',
                    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800',
                    title: 'Industry Meet 2025',
                    description: 'Connecting students with industry leaders'
                },
                // Workshops
                {
                    id: 3,
                    category: 'workshops',
                    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800',
                    title: 'ROS 2 Workshop',
                    description: 'Hands-on robotics programming workshop'
                },
                {
                    id: 4,
                    category: 'workshops',
                    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800',
                    title: 'Drone Assembly Workshop',
                    description: 'Building and programming autonomous drones'
                },
                {
                    id: 5,
                    category: 'workshops',
                    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800',
                    title: 'IoT Hackathon',
                    description: '24-hour innovation challenge'
                },
                // Projects
                {
                    id: 6,
                    category: 'projects',
                    image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=800',
                    title: 'Autonomous Delivery Bot',
                    description: 'Student project using Nav2 and SLAM'
                },
                {
                    id: 7,
                    category: 'projects',
                    image: 'https://images.unsplash.com/photo-1535378620166-273708d44e4c?w=800',
                    title: 'Smart Warehouse Robot',
                    description: 'Inventory management automation'
                },
                {
                    id: 8,
                    category: 'projects',
                    image: 'https://images.unsplash.com/photo-1587590227264-0ac64ce63ce8?w=800',
                    title: 'Agricultural Drone',
                    description: 'Precision farming technology'
                },
                // Team
                {
                    id: 9,
                    category: 'team',
                    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
                    title: 'Team PassionBots 2025',
                    description: 'Our amazing team of mentors and students'
                },
                {
                    id: 10,
                    category: 'team',
                    image: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800',
                    title: 'Mentorship Session',
                    description: 'One-on-one guidance from industry experts'
                },
                // Awards
                {
                    id: 11,
                    category: 'awards',
                    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800',
                    title: 'Best Innovation Award',
                    description: 'National Robotics Competition 2025'
                },
                {
                    id: 12,
                    category: 'awards',
                    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800',
                    title: 'Excellence in Education',
                    description: 'Recognized by top universities'
                },
                // More Events
                {
                    id: 13,
                    category: 'events',
                    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800',
                    title: 'Annual Graduation Ceremony',
                    description: 'Celebrating our successful graduates'
                },
                {
                    id: 14,
                    category: 'workshops',
                    image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800',
                    title: 'PCB Design Workshop',
                    description: 'Electronics and circuit design masterclass'
                },
                {
                    id: 15,
                    category: 'projects',
                    image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800',
                    title: 'Smart Home System',
                    description: 'IoT-based home automation project'
                }
            ];

            let currentFilter = 'all';
            let currentImageIndex = 0;
            let filteredImages = [];

            // Initialize gallery
            function initGallery() {
                filterGallery('all');
            }

            // Filter gallery by category
            function filterGallery(category) {
                currentFilter = category;
                
                // Update filter buttons
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active');
                });
                event.target.classList.add('active');
                
                // Filter images
                filteredImages = category === 'all' 
                    ? galleryData 
                    : galleryData.filter(item => item.category === category);
                
                // Render gallery
                const container = document.getElementById('gallery-container');
                const emptyState = document.getElementById('empty-state');
                
                if (filteredImages.length === 0) {
                    container.innerHTML = '';
                    emptyState.classList.remove('hidden');
                } else {
                    emptyState.classList.add('hidden');
                    container.innerHTML = filteredImages.map((item, index) => \`
                        <div class="masonry-item gallery-item rounded-2xl overflow-hidden bg-gray-800" 
                             onclick="openLightbox(\${index})"
                             data-category="\${item.category}">
                            <img src="\${item.image}" alt="\${item.title}" class="w-full h-auto object-cover">
                            <div class="gallery-overlay">
                                <h3 class="text-xl font-bold text-yellow-500 mb-2">\${item.title}</h3>
                                <p class="text-sm text-gray-300">\${item.description}</p>
                                <div class="mt-3">
                                    <span class="inline-block px-3 py-1 bg-yellow-500 bg-opacity-20 text-yellow-500 rounded-full text-xs font-semibold">
                                        <i class="fas fa-\${getCategoryIcon(item.category)} mr-1"></i>\${item.category.toUpperCase()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    \`).join('');
                }
            }

            // Get category icon
            function getCategoryIcon(category) {
                const icons = {
                    'events': 'calendar-alt',
                    'workshops': 'users-cog',
                    'projects': 'project-diagram',
                    'team': 'users',
                    'awards': 'trophy'
                };
                return icons[category] || 'image';
            }

            // Open lightbox
            function openLightbox(index) {
                currentImageIndex = index;
                const item = filteredImages[index];
                
                document.getElementById('lightbox-img').src = item.image;
                document.getElementById('lightbox-title').textContent = item.title;
                document.getElementById('lightbox-description').textContent = item.description;
                document.getElementById('lightbox').classList.add('active');
                document.body.style.overflow = 'hidden';
            }

            // Close lightbox
            function closeLightbox() {
                document.getElementById('lightbox').classList.remove('active');
                document.body.style.overflow = 'auto';
            }

            // Next image
            function nextImage() {
                currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
                const item = filteredImages[currentImageIndex];
                document.getElementById('lightbox-img').src = item.image;
                document.getElementById('lightbox-title').textContent = item.title;
                document.getElementById('lightbox-description').textContent = item.description;
            }

            // Previous image
            function previousImage() {
                currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
                const item = filteredImages[currentImageIndex];
                document.getElementById('lightbox-img').src = item.image;
                document.getElementById('lightbox-title').textContent = item.title;
                document.getElementById('lightbox-description').textContent = item.description;
            }

            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (document.getElementById('lightbox').classList.contains('active')) {
                    if (e.key === 'Escape') closeLightbox();
                    if (e.key === 'ArrowRight') nextImage();
                    if (e.key === 'ArrowLeft') previousImage();
                }
            });

            // Initialize on load
            initGallery();
        </script>
    </body>
    </html>
  `)
})

// Admin Dashboard - Demo Bookings Management
app.get('/admin/demos', async (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Demo Bookings - Admin Dashboard | PassionBots</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script>
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'pb-blue': '#1e40af',
                  'pb-purple': '#7c3aed',
                  'pb-green': '#059669'
                }
              }
            }
          }
        </script>
        <style>
          .status-badge {
            padding: 0.25rem 0.75rem;
            border-radius: 9999px;
            font-size: 0.75rem;
            font-weight: 600;
            text-transform: uppercase;
          }
          .status-scheduled { background: #dbeafe; color: #1e40af; }
          .status-completed { background: #d1fae5; color: #059669; }
          .status-cancelled { background: #fee2e2; color: #dc2626; }
          .status-rescheduled { background: #fef3c7; color: #f59e0b; }
        </style>
    </head>
    <body class="bg-gray-50">
        <!-- Header -->
        <header class="bg-gradient-to-r from-pb-blue to-pb-purple text-white shadow-lg">
            <div class="container mx-auto px-6 py-4">
                <div class="flex justify-between items-center">
                    <div>
                        <h1 class="text-2xl font-black">
                            <i class="fas fa-calendar-check mr-2"></i>
                            Demo Bookings Management
                        </h1>
                        <p class="text-blue-100 text-sm mt-1">K-12 Labs Demo Requests</p>
                    </div>
                    <div class="flex space-x-3">
                        <a href="/admin/analytics" class="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition">
                            <i class="fas fa-chart-line mr-2"></i>Analytics
                        </a>
                        <a href="/admin" class="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg transition">
                            <i class="fas fa-users mr-2"></i>Enrollments
                        </a>
                        <a href="/" class="bg-white text-pb-blue px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition">
                            <i class="fas fa-home mr-2"></i>Home
                        </a>
                    </div>
                </div>
            </div>
        </header>

        <!-- Main Content -->
        <div class="container mx-auto px-6 py-8">
            <!-- Stats Cards -->
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
                <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-500 text-sm font-semibold">Total Demos</p>
                            <p id="stat-total" class="text-3xl font-bold text-gray-800">-</p>
                        </div>
                        <i class="fas fa-calendar-alt text-4xl text-blue-500"></i>
                    </div>
                </div>

                <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-500 text-sm font-semibold">Scheduled</p>
                            <p id="stat-scheduled" class="text-3xl font-bold text-blue-600">-</p>
                        </div>
                        <i class="fas fa-clock text-4xl text-blue-600"></i>
                    </div>
                </div>

                <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-500 text-sm font-semibold">Completed</p>
                            <p id="stat-completed" class="text-3xl font-bold text-green-600">-</p>
                        </div>
                        <i class="fas fa-check-circle text-4xl text-green-500"></i>
                    </div>
                </div>

                <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-red-500">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-500 text-sm font-semibold">Cancelled</p>
                            <p id="stat-cancelled" class="text-3xl font-bold text-red-600">-</p>
                        </div>
                        <i class="fas fa-times-circle text-4xl text-red-500"></i>
                    </div>
                </div>

                <div class="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-gray-500 text-sm font-semibold">This Week</p>
                            <p id="stat-week" class="text-3xl font-bold text-purple-600">-</p>
                        </div>
                        <i class="fas fa-calendar-week text-4xl text-purple-500"></i>
                    </div>
                </div>
            </div>

            <!-- Filters -->
            <div class="bg-white rounded-lg shadow-md p-6 mb-6">
                <div class="flex flex-wrap gap-4">
                    <button onclick="filterDemos('all')" class="filter-btn bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg font-semibold transition active">
                        All
                    </button>
                    <button onclick="filterDemos('scheduled')" class="filter-btn bg-blue-100 hover:bg-blue-200 text-blue-700 px-4 py-2 rounded-lg font-semibold transition">
                        Scheduled
                    </button>
                    <button onclick="filterDemos('completed')" class="filter-btn bg-green-100 hover:bg-green-200 text-green-700 px-4 py-2 rounded-lg font-semibold transition">
                        Completed
                    </button>
                    <button onclick="filterDemos('cancelled')" class="filter-btn bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-lg font-semibold transition">
                        Cancelled
                    </button>
                    <div class="ml-auto">
                        <button onclick="loadDemos()" class="bg-pb-blue hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition">
                            <i class="fas fa-sync-alt mr-2"></i>Refresh
                        </button>
                    </div>
                </div>
            </div>

            <!-- Demos Table -->
            <div class="bg-white rounded-lg shadow-md overflow-hidden">
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead class="bg-gray-50 border-b-2 border-gray-200">
                            <tr>
                                <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Demo ID</th>
                                <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">School</th>
                                <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Contact</th>
                                <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Date & Time</th>
                                <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Status</th>
                                <th class="px-6 py-4 text-left text-xs font-bold text-gray-700 uppercase">Actions</th>
                            </tr>
                        </thead>
                        <tbody id="demos-tbody" class="divide-y divide-gray-200">
                            <tr>
                                <td colspan="6" class="px-6 py-8 text-center text-gray-500">
                                    <i class="fas fa-spinner fa-spin text-3xl mb-3"></i>
                                    <p>Loading demo bookings...</p>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <!-- Demo Details Modal -->
        <div id="demoModal" class="fixed inset-0 bg-black bg-opacity-50 hidden items-center justify-center z-50" style="display: none;">
            <div class="bg-white rounded-xl shadow-2xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
                <div class="sticky top-0 bg-gradient-to-r from-pb-blue to-pb-purple text-white p-6 rounded-t-xl">
                    <div class="flex justify-between items-center">
                        <h2 class="text-2xl font-bold">
                            <i class="fas fa-info-circle mr-2"></i>
                            Demo Details
                        </h2>
                        <button onclick="closeModal()" class="text-white hover:text-gray-200">
                            <i class="fas fa-times text-2xl"></i>
                        </button>
                    </div>
                </div>
                <div id="modalContent" class="p-6">
                    <!-- Content will be loaded dynamically -->
                </div>
            </div>
        </div>

        <script>
            let currentFilter = 'all';
            let allDemos = [];

            // Load statistics
            async function loadStats() {
                try {
                    const response = await fetch('/api/admin/demos/stats/overview');
                    const result = await response.json();
                    
                    if (result.success) {
                        document.getElementById('stat-total').textContent = result.data.total;
                        document.getElementById('stat-scheduled').textContent = result.data.scheduled;
                        document.getElementById('stat-completed').textContent = result.data.completed;
                        document.getElementById('stat-cancelled').textContent = result.data.cancelled;
                        document.getElementById('stat-week').textContent = result.data.thisWeek;
                    }
                } catch (error) {
                    console.error('Error loading stats:', error);
                }
            }

            // Load demos
            async function loadDemos(status = null) {
                try {
                    const url = status ? \`/api/admin/demos?status=\${status}\` : '/api/admin/demos';
                    const response = await fetch(url);
                    const result = await response.json();
                    
                    if (result.success) {
                        allDemos = result.data;
                        displayDemos(allDemos);
                    }
                } catch (error) {
                    console.error('Error loading demos:', error);
                    document.getElementById('demos-tbody').innerHTML = \`
                        <tr>
                            <td colspan="6" class="px-6 py-8 text-center text-red-500">
                                <i class="fas fa-exclamation-triangle text-3xl mb-3"></i>
                                <p>Error loading demos. Please try again.</p>
                            </td>
                        </tr>
                    \`;
                }
            }

            // Display demos
            function displayDemos(demos) {
                const tbody = document.getElementById('demos-tbody');
                
                if (demos.length === 0) {
                    tbody.innerHTML = \`
                        <tr>
                            <td colspan="6" class="px-6 py-8 text-center text-gray-500">
                                <i class="fas fa-calendar-times text-3xl mb-3"></i>
                                <p>No demo bookings found.</p>
                            </td>
                        </tr>
                    \`;
                    return;
                }
                
                tbody.innerHTML = demos.map(demo => \`
                    <tr class="hover:bg-gray-50 transition">
                        <td class="px-6 py-4">
                            <p class="font-mono text-sm font-semibold text-pb-blue">\${demo.demo_id}</p>
                            <p class="text-xs text-gray-500">\${new Date(demo.created_at).toLocaleDateString()}</p>
                        </td>
                        <td class="px-6 py-4">
                            <p class="font-semibold text-gray-800">\${demo.school_name}</p>
                            <p class="text-sm text-gray-600">\${demo.board} • \${demo.student_strength} students</p>
                            <p class="text-xs text-gray-500">\${demo.location}</p>
                        </td>
                        <td class="px-6 py-4">
                            <p class="font-semibold text-gray-800">\${demo.contact_person}</p>
                            <p class="text-sm text-gray-600">\${demo.designation}</p>
                            <p class="text-xs text-blue-600">\${demo.email}</p>
                            <p class="text-xs text-gray-500">\${demo.phone}</p>
                        </td>
                        <td class="px-6 py-4">
                            <p class="font-semibold text-gray-800">\${new Date(demo.demo_date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</p>
                            <p class="text-sm text-gray-600">\${demo.demo_time}</p>
                        </td>
                        <td class="px-6 py-4">
                            <span class="status-badge status-\${demo.status}">\${demo.status}</span>
                        </td>
                        <td class="px-6 py-4">
                            <div class="flex space-x-2">
                                <button onclick="viewDemo('\${demo.demo_id}')" class="text-blue-600 hover:text-blue-800" title="View Details">
                                    <i class="fas fa-eye"></i>
                                </button>
                                <a href="\${demo.meet_link}" target="_blank" class="text-green-600 hover:text-green-800" title="Join Meet">
                                    <i class="fas fa-video"></i>
                                </a>
                                <button onclick="updateStatus('\${demo.demo_id}', 'completed')" class="text-purple-600 hover:text-purple-800" title="Mark Completed">
                                    <i class="fas fa-check"></i>
                                </button>
                                <button onclick="updateStatus('\${demo.demo_id}', 'cancelled')" class="text-red-600 hover:text-red-800" title="Cancel">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                \`).join('');
            }

            // Filter demos
            function filterDemos(status) {
                currentFilter = status;
                
                // Update button styles
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active', 'ring-2', 'ring-offset-2');
                });
                event.target.classList.add('active', 'ring-2', 'ring-offset-2');
                
                if (status === 'all') {
                    displayDemos(allDemos);
                } else {
                    const filtered = allDemos.filter(demo => demo.status === status);
                    displayDemos(filtered);
                }
            }

            // View demo details
            async function viewDemo(demoId) {
                try {
                    const response = await fetch(\`/api/admin/demos/\${demoId}\`);
                    const result = await response.json();
                    
                    if (result.success) {
                        const demo = result.data;
                        const modalContent = document.getElementById('modalContent');
                        modalContent.innerHTML = \`
                            <div class="space-y-6">
                                <div class="grid md:grid-cols-2 gap-6">
                                    <div class="space-y-4">
                                        <h3 class="text-lg font-bold text-gray-800 border-b pb-2">School Information</h3>
                                        <div>
                                            <p class="text-sm text-gray-500">School Name</p>
                                            <p class="font-semibold">\${demo.school_name}</p>
                                        </div>
                                        <div>
                                            <p class="text-sm text-gray-500">Board</p>
                                            <p class="font-semibold">\${demo.board}</p>
                                        </div>
                                        <div>
                                            <p class="text-sm text-gray-500">Student Strength</p>
                                            <p class="font-semibold">\${demo.student_strength}</p>
                                        </div>
                                        <div>
                                            <p class="text-sm text-gray-500">Location</p>
                                            <p class="font-semibold">\${demo.location}</p>
                                        </div>
                                    </div>

                                    <div class="space-y-4">
                                        <h3 class="text-lg font-bold text-gray-800 border-b pb-2">Contact Person</h3>
                                        <div>
                                            <p class="text-sm text-gray-500">Name</p>
                                            <p class="font-semibold">\${demo.contact_person}</p>
                                        </div>
                                        <div>
                                            <p class="text-sm text-gray-500">Designation</p>
                                            <p class="font-semibold">\${demo.designation}</p>
                                        </div>
                                        <div>
                                            <p class="text-sm text-gray-500">Email</p>
                                            <p class="font-semibold text-blue-600">\${demo.email}</p>
                                        </div>
                                        <div>
                                            <p class="text-sm text-gray-500">Phone</p>
                                            <p class="font-semibold">\${demo.phone}</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 class="text-lg font-bold text-gray-800 border-b pb-2 mb-4">Demo Details</h3>
                                    <div class="grid md:grid-cols-3 gap-4">
                                        <div>
                                            <p class="text-sm text-gray-500">Demo ID</p>
                                            <p class="font-mono font-semibold text-pb-blue">\${demo.demo_id}</p>
                                        </div>
                                        <div>
                                            <p class="text-sm text-gray-500">Date</p>
                                            <p class="font-semibold">\${new Date(demo.demo_date).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                                        </div>
                                        <div>
                                            <p class="text-sm text-gray-500">Time</p>
                                            <p class="font-semibold">\${demo.demo_time}</p>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h3 class="text-lg font-bold text-gray-800 border-b pb-2 mb-4">Interested Labs</h3>
                                    <p class="text-gray-700">\${demo.interested_labs || 'Not specified'}</p>
                                </div>

                                \${demo.notes ? \`
                                <div>
                                    <h3 class="text-lg font-bold text-gray-800 border-b pb-2 mb-4">Additional Notes</h3>
                                    <p class="text-gray-700 bg-gray-50 p-4 rounded-lg">\${demo.notes}</p>
                                </div>
                                \` : ''}

                                <div>
                                    <h3 class="text-lg font-bold text-gray-800 border-b pb-2 mb-4">Meeting Link</h3>
                                    <a href="\${demo.meet_link}" target="_blank" class="inline-block bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition">
                                        <i class="fas fa-video mr-2"></i>Join Google Meet
                                    </a>
                                    <p class="text-xs text-gray-500 mt-2">\${demo.meet_link}</p>
                                </div>

                                <div class="flex justify-end space-x-3 pt-4 border-t">
                                    <button onclick="updateStatus('\${demo.demo_id}', 'completed')" class="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold transition">
                                        <i class="fas fa-check mr-2"></i>Mark Completed
                                    </button>
                                    <button onclick="updateStatus('\${demo.demo_id}', 'cancelled')" class="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg font-semibold transition">
                                        <i class="fas fa-times mr-2"></i>Cancel Demo
                                    </button>
                                </div>
                            </div>
                        \`;
                        
                        document.getElementById('demoModal').style.display = 'flex';
                    }
                } catch (error) {
                    console.error('Error loading demo details:', error);
                    alert('Failed to load demo details');
                }
            }

            // Update demo status
            async function updateStatus(demoId, newStatus) {
                if (!confirm(\`Are you sure you want to mark this demo as \${newStatus}?\`)) {
                    return;
                }

                try {
                    const response = await fetch(\`/api/admin/demos/\${demoId}\`, {
                        method: 'PATCH',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ status: newStatus })
                    });
                    
                    const result = await response.json();
                    
                    if (result.success) {
                        alert('Demo status updated successfully!');
                        closeModal();
                        loadDemos();
                        loadStats();
                    } else {
                        alert('Failed to update status: ' + result.message);
                    }
                } catch (error) {
                    console.error('Error updating status:', error);
                    alert('Failed to update status');
                }
            }

            // Close modal
            function closeModal() {
                document.getElementById('demoModal').style.display = 'none';
            }

            // Initialize
            loadStats();
            loadDemos();

            // Auto-refresh every 30 seconds
            setInterval(() => {
                loadStats();
                loadDemos();
            }, 30000);
        </script>
    </body>
    </html>
  `)
})

// Analytics Dashboard (Admin) - Simplified without charts
app.get('/admin/analytics', async (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Analytics Dashboard - PassionBots</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    </head>
    <body class="bg-gray-50">
        <div class="min-h-screen">
            <!-- Header -->
            <header class="bg-black text-white p-6 shadow-lg">
                <div class="container mx-auto">
                    <div class="flex justify-between items-center mb-4">
                        <h1 class="text-3xl font-black">
                            <span class="text-yellow-500">PassionBots</span> Admin Dashboard
                        </h1>
                        <a href="/" class="bg-yellow-500 text-black px-6 py-2 rounded-full font-bold hover:bg-yellow-400 transition">
                            <i class="fas fa-home mr-2"></i>Back to Site
                        </a>
                    </div>
                    <!-- Navigation Tabs -->
                    <nav class="flex space-x-4 border-t border-gray-700 pt-4">
                        <a href="/admin" class="text-white hover:text-yellow-500 px-6 py-2 rounded-full font-bold transition">
                            <i class="fas fa-users mr-2"></i>Enrollments
                        </a>
                        <a href="/admin/analytics" class="bg-yellow-500 text-black px-6 py-2 rounded-full font-bold">
                            <i class="fas fa-chart-line mr-2"></i>Analytics
                        </a>
                    </nav>
                </div>
            </header>

            <div class="container mx-auto p-6">
                <!-- Time Period Filter -->
                <div class="mb-6 flex justify-between items-center">
                    <h2 class="text-2xl font-bold text-gray-800">Visitor Analytics</h2>
                    <select id="period-filter" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500">
                        <option value="all">All Time</option>
                        <option value="7">Last 7 Days</option>
                        <option value="30">Last 30 Days</option>
                        <option value="90">Last 90 Days</option>
                        <option value="365">Last Year</option>
                    </select>
                </div>

                <!-- Real-time Stats -->
                <div class="mb-6 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white p-6 rounded-lg shadow-lg">
                    <div class="flex items-center justify-between">
                        <div>
                            <p class="text-lg font-semibold opacity-90">Active Visitors (Last 5 min)</p>
                            <p id="active-visitors" class="text-4xl font-black">-</p>
                        </div>
                        <div class="text-5xl">
                            <i class="fas fa-users animate-pulse"></i>
                        </div>
                    </div>
                </div>

                <!-- Stats Cards -->
                <div class="grid md:grid-cols-4 gap-6 mb-8">
                    <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-gray-600 text-sm font-semibold">Total Visitors</p>
                                <p id="total-visitors" class="text-3xl font-black text-gray-800">-</p>
                            </div>
                            <i class="fas fa-eye text-4xl text-blue-500"></i>
                        </div>
                    </div>
                    
                    <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-gray-600 text-sm font-semibold">Unique Visitors</p>
                                <p id="unique-visitors" class="text-3xl font-black text-gray-800">-</p>
                            </div>
                            <i class="fas fa-user-check text-4xl text-green-500"></i>
                        </div>
                    </div>
                    
                    <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-purple-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-gray-600 text-sm font-semibold">Top Country</p>
                                <p id="top-country" class="text-2xl font-black text-gray-800">-</p>
                            </div>
                            <i class="fas fa-globe text-4xl text-purple-500"></i>
                        </div>
                    </div>
                    
                    <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="text-gray-600 text-sm font-semibold">Top Page</p>
                                <p id="top-page" class="text-xl font-black text-gray-800">-</p>
                            </div>
                            <i class="fas fa-file text-4xl text-orange-500"></i>
                        </div>
                    </div>
                </div>

                <!-- Top Pages & Top Countries -->
                <div class="grid md:grid-cols-2 gap-6 mb-8">
                    <!-- Top Pages -->
                    <div class="bg-white p-6 rounded-lg shadow-md">
                        <h3 class="text-xl font-bold text-gray-800 mb-4">
                            <i class="fas fa-file mr-2 text-orange-500"></i>Top Pages
                        </h3>
                        <div id="top-pages-list" class="space-y-3">
                            <p class="text-gray-500 text-center py-4">Loading...</p>
                        </div>
                    </div>

                    <!-- Top Countries -->
                    <div class="bg-white p-6 rounded-lg shadow-md">
                        <h3 class="text-xl font-bold text-gray-800 mb-4">
                            <i class="fas fa-map-marker-alt mr-2 text-blue-500"></i>Top Countries
                        </h3>
                        <div id="top-countries-list" class="space-y-3">
                            <p class="text-gray-500 text-center py-4">Loading...</p>
                        </div>
                    </div>
                </div>

                <!-- Recent Visits -->
                <div class="bg-white p-6 rounded-lg shadow-md mb-8">
                    <h3 class="text-xl font-bold text-gray-800 mb-4">
                        <i class="fas fa-clock mr-2 text-green-500"></i>Recent Visits (Last 100)
                    </h3>
                    <div id="recent-visits" class="space-y-2 max-h-96 overflow-y-auto">
                        <p class="text-gray-500 text-center py-4">Loading...</p>
                    </div>
                </div>
            </div>
        </div>

        <script>
            // Load analytics data
            async function loadAnalytics() {
                const days = document.getElementById('period-filter').value;
                
                try {
                    // Summary data
                    const summaryRes = await fetch(\`/api/analytics/summary?days=\${days}\`);
                    const summary = await summaryRes.json();
                    
                    // Update stats
                    document.getElementById('total-visitors').textContent = summary.total_visitors || 0;
                    document.getElementById('unique-visitors').textContent = summary.unique_visitors || 0;
                    
                    if (summary.top_countries && summary.top_countries.length > 0) {
                        document.getElementById('top-country').textContent = summary.top_countries[0].country;
                    }
                    
                    if (summary.top_pages && summary.top_pages.length > 0) {
                        const topPage = summary.top_pages[0].page_url;
                        document.getElementById('top-page').textContent = topPage === '/' ? 'Home' : topPage.substring(1, 15);
                    }
                    
                    // Update top pages list
                    const pagesList = document.getElementById('top-pages-list');
                    if (summary.top_pages && summary.top_pages.length > 0) {
                        pagesList.innerHTML = summary.top_pages.map((p, i) => \`
                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                                <div class="flex items-center">
                                    <span class="font-bold text-lg text-gray-400 mr-3">\${i + 1}</span>
                                    <span class="font-semibold text-gray-800">\${p.page_url === '/' ? 'Home' : p.page_url}</span>
                                </div>
                                <span class="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-bold">\${p.count} views</span>
                            </div>
                        \`).join('');
                    } else {
                        pagesList.innerHTML = '<p class="text-gray-500 text-center py-4">No data available</p>';
                    }
                    
                    // Update top countries list
                    const countriesList = document.getElementById('top-countries-list');
                    if (summary.top_countries && summary.top_countries.length > 0) {
                        countriesList.innerHTML = summary.top_countries.map((c, i) => \`
                            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                                <div class="flex items-center">
                                    <span class="font-bold text-lg text-gray-400 mr-3">\${i + 1}</span>
                                    <span class="font-semibold text-gray-800">\${c.country}</span>
                                </div>
                                <span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-bold">\${c.count} visits</span>
                            </div>
                        \`).join('');
                    } else {
                        countriesList.innerHTML = '<p class="text-gray-500 text-center py-4">No data available</p>';
                    }
                    
                } catch (error) {
                    console.error('Failed to load analytics:', error);
                }
            }

            // Load recent visits
            async function loadRecentVisits() {
                try {
                    const res = await fetch('/api/analytics/visitors?limit=100');
                    const data = await res.json();
                    
                    // Update recent visits
                    const recentDiv = document.getElementById('recent-visits');
                    if (data.visitors && data.visitors.length > 0) {
                        recentDiv.innerHTML = data.visitors.map(v => {
                            const date = new Date(v.visit_timestamp);
                            const timeStr = date.toLocaleString();
                            return \`
                                <div class="flex items-center justify-between p-3 bg-gray-50 rounded hover:bg-gray-100 transition">
                                    <div class="flex-1">
                                        <div class="flex items-center mb-1">
                                            <i class="fas fa-map-marker-alt text-blue-500 mr-2"></i>
                                            <span class="font-semibold text-gray-800">\${v.city || 'Unknown'}, \${v.country || 'Unknown'}</span>
                                        </div>
                                        <div class="flex items-center text-sm text-gray-600">
                                            <i class="fas fa-file text-orange-500 mr-2"></i>
                                            <span>\${v.page_url}</span>
                                        </div>
                                        <div class="text-xs text-gray-400 mt-1">\${v.ip_address || 'N/A'} • \${v.user_agent ? v.user_agent.substring(0, 50) + '...' : 'N/A'}</div>
                                    </div>
                                    <div class="text-right ml-4">
                                        <div class="text-sm font-semibold text-gray-700">\${timeStr}</div>
                                        <div class="text-xs text-gray-500">\${v.timezone || 'N/A'}</div>
                                    </div>
                                </div>
                            \`;
                        }).join('');
                    } else {
                        recentDiv.innerHTML = '<p class="text-gray-500 text-center py-4">No visits recorded yet</p>';
                    }
                    
                } catch (error) {
                    console.error('Failed to load visitors:', error);
                }
            }

            // Load real-time active visitors
            async function loadRealtime() {
                try {
                    const res = await fetch('/api/analytics/realtime');
                    const data = await res.json();
                    document.getElementById('active-visitors').textContent = data.active_visitors || 0;
                } catch (error) {
                    console.error('Failed to load real-time data:', error);
                }
            }

            // Period filter change
            document.getElementById('period-filter').addEventListener('change', () => {
                loadAnalytics();
                loadRecentVisits();
            });

            // Initial load
            loadAnalytics();
            loadRecentVisits();
            loadRealtime();

            // Auto-refresh every 30 seconds
            setInterval(() => {
                loadRecentVisits();
                loadRealtime();
            }, 30000);
        </script>
    </body>
    </html>
  `)
})

app.get('/admin', async (c) => {
  const { DB } = c.env
  
  try {
    const enrollments = await DB.prepare('SELECT * FROM enrollments ORDER BY created_at DESC LIMIT 100').all()
    const stats = await DB.prepare(`
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN course_type = 'premium' THEN 1 ELSE 0 END) as premium_count,
        SUM(CASE WHEN course_type = 'learning-only' THEN 1 ELSE 0 END) as learning_only_count,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_count,
        SUM(CASE WHEN status = 'contacted' THEN 1 ELSE 0 END) as contacted_count,
        SUM(CASE WHEN status = 'enrolled' THEN 1 ELSE 0 END) as enrolled_count
      FROM enrollments
    `).first()
    
    return c.html(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Admin Dashboard - PassionBots Enrollments</title>
          <script src="https://cdn.tailwindcss.com"></script>
          <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
          <script>
            tailwind.config = {
              theme: {
                extend: {
                  colors: {
                    'passion-yellow': '#FFD700',
                    'passion-black': '#000000',
                    'passion-dark': '#1a1a1a',
                  }
                }
              }
            }
          </script>
      </head>
      <body class="bg-gray-50">
          <div class="min-h-screen">
              <!-- Header -->
              <header class="bg-black text-white p-6 shadow-lg">
                  <div class="container mx-auto">
                      <div class="flex justify-between items-center mb-4">
                          <h1 class="text-3xl font-black">
                              <span class="text-passion-yellow">PassionBots</span> Admin Dashboard
                          </h1>
                          <a href="/" class="bg-passion-yellow text-black px-6 py-2 rounded-full font-bold hover:bg-yellow-400 transition">
                              <i class="fas fa-home mr-2"></i>Back to Site
                          </a>
                      </div>
                      <!-- Navigation Tabs -->
                      <nav class="flex space-x-4 border-t border-gray-700 pt-4">
                          <a href="/admin" class="bg-passion-yellow text-black px-6 py-2 rounded-full font-bold">
                              <i class="fas fa-users mr-2"></i>Enrollments
                          </a>
                          <a href="/admin/analytics" class="text-white hover:text-passion-yellow px-6 py-2 rounded-full font-bold transition">
                              <i class="fas fa-chart-line mr-2"></i>Analytics
                          </a>
                      </nav>
                  </div>
              </header>

              <div class="container mx-auto p-6">
                  <!-- Stats Cards -->
                  <div class="grid md:grid-cols-4 gap-6 mb-8">
                      <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
                          <div class="flex items-center justify-between">
                              <div>
                                  <p class="text-gray-600 text-sm font-semibold">Total Enrollments</p>
                                  <p class="text-3xl font-black text-gray-800">${stats?.total || 0}</p>
                              </div>
                              <i class="fas fa-users text-4xl text-blue-500"></i>
                          </div>
                      </div>
                      
                      <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
                          <div class="flex items-center justify-between">
                              <div>
                                  <p class="text-gray-600 text-sm font-semibold">Premium Kit</p>
                                  <p class="text-3xl font-black text-gray-800">${stats?.premium_count || 0}</p>
                              </div>
                              <i class="fas fa-box text-4xl text-yellow-500"></i>
                          </div>
                      </div>
                      
                      <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
                          <div class="flex items-center justify-between">
                              <div>
                                  <p class="text-gray-600 text-sm font-semibold">Learning-Only</p>
                                  <p class="text-3xl font-black text-gray-800">${stats?.learning_only_count || 0}</p>
                              </div>
                              <i class="fas fa-graduation-cap text-4xl text-green-500"></i>
                          </div>
                      </div>
                      
                      <div class="bg-white p-6 rounded-lg shadow-md border-l-4 border-orange-500">
                          <div class="flex items-center justify-between">
                              <div>
                                  <p class="text-gray-600 text-sm font-semibold">Pending</p>
                                  <p class="text-3xl font-black text-gray-800">${stats?.pending_count || 0}</p>
                              </div>
                              <i class="fas fa-clock text-4xl text-orange-500"></i>
                          </div>
                      </div>
                  </div>

                  <!-- Enrollments Table -->
                  <div class="bg-white rounded-lg shadow-md overflow-hidden">
                      <div class="p-6 bg-gray-100 border-b flex justify-between items-center">
                          <h2 class="text-2xl font-black text-gray-800">Recent Enrollments</h2>
                          <button onclick="location.reload()" class="bg-passion-yellow text-black px-4 py-2 rounded-lg font-bold hover:bg-yellow-400 transition">
                              <i class="fas fa-sync-alt mr-2"></i>Refresh
                          </button>
                      </div>
                      
                      <div class="overflow-x-auto">
                          <table class="w-full">
                              <thead class="bg-gray-200">
                                  <tr>
                                      <th class="p-4 text-left font-bold text-gray-700">ID</th>
                                      <th class="p-4 text-left font-bold text-gray-700">Name</th>
                                      <th class="p-4 text-left font-bold text-gray-700">Email</th>
                                      <th class="p-4 text-left font-bold text-gray-700">Phone</th>
                                      <th class="p-4 text-left font-bold text-gray-700">Course</th>
                                      <th class="p-4 text-left font-bold text-gray-700">University</th>
                                      <th class="p-4 text-left font-bold text-gray-700">Status</th>
                                      <th class="p-4 text-left font-bold text-gray-700">Date</th>
                                      <th class="p-4 text-center font-bold text-gray-700">Actions</th>
                                  </tr>
                              </thead>
                              <tbody>
                                  ${enrollments.results.length === 0 ? `
                                      <tr>
                                          <td colspan="9" class="p-8 text-center text-gray-500">
                                              <i class="fas fa-inbox text-4xl mb-4"></i>
                                              <p class="font-semibold">No enrollments yet</p>
                                              <p class="text-sm">Enrollments will appear here once students submit the form</p>
                                          </td>
                                      </tr>
                                  ` : enrollments.results.map((enrollment: any) => `
                                      <tr class="border-b hover:bg-gray-50" id="row-${enrollment.id}">
                                          <td class="p-4 font-mono text-sm">#${enrollment.id}</td>
                                          <td class="p-4 font-semibold">${enrollment.name}</td>
                                          <td class="p-4 text-sm">
                                              <a href="mailto:${enrollment.email}" class="text-blue-600 hover:underline">${enrollment.email}</a>
                                          </td>
                                          <td class="p-4 text-sm">
                                              <a href="tel:${enrollment.phone}" class="text-blue-600 hover:underline">${enrollment.phone}</a>
                                          </td>
                                          <td class="p-4">
                                              <span class="px-3 py-1 rounded-full text-xs font-bold ${enrollment.course_type === 'premium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}">
                                                  ${enrollment.course_type === 'premium' ? '₹14,999 Premium' : '₹7,999 Learning'}
                                              </span>
                                          </td>
                                          <td class="p-4 text-sm">${enrollment.university || '-'}</td>
                                          <td class="p-4">
                                              <select onchange="updateStatus(${enrollment.id}, this.value)" class="px-3 py-1 rounded-full text-xs font-bold border-2 cursor-pointer ${
                                                enrollment.status === 'pending' ? 'bg-orange-100 text-orange-800 border-orange-300' : 
                                                enrollment.status === 'contacted' ? 'bg-blue-100 text-blue-800 border-blue-300' : 
                                                enrollment.status === 'enrolled' ? 'bg-green-100 text-green-800 border-green-300' : 
                                                'bg-red-100 text-red-800 border-red-300'
                                              }">
                                                  <option value="pending" ${enrollment.status === 'pending' ? 'selected' : ''}>Pending</option>
                                                  <option value="contacted" ${enrollment.status === 'contacted' ? 'selected' : ''}>Contacted</option>
                                                  <option value="enrolled" ${enrollment.status === 'enrolled' ? 'selected' : ''}>Enrolled</option>
                                                  <option value="rejected" ${enrollment.status === 'rejected' ? 'selected' : ''}>Rejected</option>
                                              </select>
                                          </td>
                                          <td class="p-4 text-sm text-gray-600">${new Date(enrollment.created_at).toLocaleDateString()} ${new Date(enrollment.created_at).toLocaleTimeString()}</td>
                                          <td class="p-4 text-center space-x-2">
                                              <a href="https://wa.me/${enrollment.phone}?text=Hi%20${encodeURIComponent(enrollment.name)},%20regarding%20your%20PassionBots%20enrollment..." 
                                                 target="_blank"
                                                 class="inline-block bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs font-bold transition"
                                                 title="WhatsApp">
                                                  <i class="fab fa-whatsapp"></i>
                                              </a>
                                              <button onclick="deleteEnrollment(${enrollment.id})" 
                                                      class="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs font-bold transition"
                                                      title="Delete">
                                                  <i class="fas fa-trash"></i>
                                              </button>
                                          </td>
                                      </tr>
                                  `).join('')}
                              </tbody>
                          </table>
                      </div>
                  </div>

                  <!-- API Endpoints Info -->
                  <div class="mt-8 bg-black text-white p-6 rounded-lg">
                      <h3 class="text-xl font-black mb-4 text-passion-yellow">API Endpoints & Quick Actions</h3>
                      <div class="grid md:grid-cols-2 gap-4">
                          <div>
                              <h4 class="font-bold text-green-400 mb-2">Available Endpoints:</h4>
                              <div class="space-y-2 font-mono text-sm">
                                  <p><span class="text-green-400">GET</span> /admin - Admin dashboard</p>
                                  <p><span class="text-green-400">GET</span> /api/enrollments - All enrollments</p>
                                  <p><span class="text-yellow-400">POST</span> /api/enroll - New enrollment</p>
                                  <p><span class="text-blue-400">PUT</span> /api/enrollments/:id/status - Update status</p>
                                  <p><span class="text-red-400">DELETE</span> /api/enrollments/:id - Delete enrollment</p>
                              </div>
                          </div>
                          <div>
                              <h4 class="font-bold text-passion-yellow mb-2">Quick Actions:</h4>
                              <div class="space-y-2">
                                  <button onclick="exportToCSV()" class="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-bold transition">
                                      <i class="fas fa-file-csv mr-2"></i>Export to CSV
                                  </button>
                                  <a href="/" class="block w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-bold text-center transition">
                                      <i class="fas fa-external-link-alt mr-2"></i>View Landing Page
                                  </a>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
          
          <script>
              // Update enrollment status
              async function updateStatus(id, status) {
                  if (!confirm(\`Update status to "\${status}"?\`)) {
                      location.reload();
                      return;
                  }
                  
                  try {
                      const response = await fetch(\`/api/enrollments/\${id}/status\`, {
                          method: 'PUT',
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify({ status })
                      });
                      
                      const result = await response.json();
                      
                      if (result.success) {
                          alert('Status updated successfully!');
                          location.reload();
                      } else {
                          alert('Failed to update status: ' + result.message);
                          location.reload();
                      }
                  } catch (error) {
                      alert('Error updating status');
                      location.reload();
                  }
              }
              
              // Delete enrollment
              async function deleteEnrollment(id) {
                  if (!confirm('Are you sure you want to delete this enrollment? This action cannot be undone.')) {
                      return;
                  }
                  
                  try {
                      const response = await fetch(\`/api/enrollments/\${id}\`, {
                          method: 'DELETE'
                      });
                      
                      const result = await response.json();
                      
                      if (result.success) {
                          // Remove row with animation
                          const row = document.getElementById(\`row-\${id}\`);
                          if (row) {
                              row.style.transition = 'opacity 0.3s';
                              row.style.opacity = '0';
                              setTimeout(() => {
                                  row.remove();
                                  alert('Enrollment deleted successfully!');
                              }, 300);
                          }
                      } else {
                          alert('Failed to delete enrollment: ' + result.message);
                      }
                  } catch (error) {
                      alert('Error deleting enrollment');
                  }
              }
              
              // Export to CSV
              function exportToCSV() {
                  const table = document.querySelector('table');
                  let csv = [];
                  
                  // Headers
                  const headers = ['ID', 'Name', 'Email', 'Phone', 'Course', 'University', 'Status', 'Date'];
                  csv.push(headers.join(','));
                  
                  // Rows
                  const rows = table.querySelectorAll('tbody tr');
                  rows.forEach(row => {
                      const cols = row.querySelectorAll('td');
                      if (cols.length > 1) {
                          const rowData = [
                              cols[0].textContent.trim(),
                              cols[1].textContent.trim(),
                              cols[2].textContent.trim(),
                              cols[3].textContent.trim(),
                              cols[4].textContent.trim(),
                              cols[5].textContent.trim(),
                              cols[6].querySelector('select')?.value || '',
                              cols[7].textContent.trim()
                          ];
                          csv.push(rowData.map(val => \`"\${val}"\`).join(','));
                      }
                  });
                  
                  // Download
                  const csvContent = csv.join('\\n');
                  const blob = new Blob([csvContent], { type: 'text/csv' });
                  const url = window.URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = \`passionbots-enrollments-\${new Date().toISOString().split('T')[0]}.csv\`;
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  window.URL.revokeObjectURL(url);
              }
              
              // Auto-refresh every 60 seconds
              let autoRefresh = setInterval(() => {
                  console.log('Auto-refreshing data...');
                  location.reload();
              }, 60000);
              
              // Stop auto-refresh on user interaction
              document.addEventListener('click', () => {
                  clearInterval(autoRefresh);
              });
          </script>
      </body>
      </html>
    `)
  } catch (error) {
    console.error('Admin dashboard error:', error)
    return c.html(`
      <html>
        <body>
          <h1>Error loading admin dashboard</h1>
          <p>${error}</p>
        </body>
      </html>
    `, 500)
  }
})

// Drone Engineering Course Page
app.get('/drone-course', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Drone Engineering & Programmable Flight Course | PassionBots</title>
        <meta name="description" content="Master drone design, programming, and autonomous flight. 8-week intensive course with FLYQ ESP32-S3 platform.">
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
                  'drone-blue': '#00A8E8',
                  'drone-dark': '#003459'
                },
                fontFamily: {
                  sans: ['Inter', 'sans-serif'],
                }
              }
            }
          }
        </script>
    </head>
    <body class="font-sans bg-white text-gray-900">
        
        <!-- Global Navigation -->
        <nav class="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-passion-yellow/20">
            <div class="container mx-auto px-4">
                <div class="flex items-center justify-between h-20">
                    <!-- Logo -->
                    <a href="/" class="flex items-center space-x-2">
                        <span class="text-2xl font-black text-white">Passion<span class="text-passion-yellow">Bots</span></span>
                    </a>
                    
                    <!-- Desktop Navigation -->
                    <div class="hidden md:flex items-center space-x-8">
                        <a href="/" class="text-white hover:text-passion-yellow transition-colors font-semibold">
                            IoT & Robotics
                        </a>
                        <div class="relative group">
                            <button class="text-passion-yellow font-bold flex items-center">
                                Drone Course
                                <i class="fas fa-chevron-down ml-2 text-xs"></i>
                            </button>
                            <!-- Dropdown Menu -->
                            <div class="absolute top-full left-0 mt-2 w-64 bg-black/95 backdrop-blur-sm border-2 border-passion-yellow/20 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <div class="p-2">
                                    <a href="/drone-course" class="block px-4 py-3 text-passion-yellow font-bold bg-passion-yellow/10 rounded-lg">
                                        <i class="fas fa-drone mr-3"></i>Course Overview
                                    </a>
                                    <a href="/drone-curriculum" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-book mr-3"></i>Full Curriculum
                                    </a>
                                    <a href="/drone-course#faq" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-question-circle mr-3"></i>FAQs
                                    </a>
                                    <a href="/drone-course#projects" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-rocket mr-3"></i>Projects
                                    </a>
                                </div>
                            </div>
                        </div>

                        <a href="/gallery" class="text-white hover:text-passion-yellow transition-colors font-semibold">
                            <i class="fas fa-images mr-2"></i>Gallery
                        </a>

                        <a href="https://flyqdrone.in" target="_blank" class="text-white hover:text-passion-yellow transition-colors font-semibold">
                            FLYQ Drones
                        </a>
                    </div>
                    
                    <!-- CTA Button -->
                    <div class="hidden md:block">
                        <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20Drone%20Engineering%20%26%20Programmable%20Flight%20Course.%20I'd%20like%20to%20know%20more%20about%3A%0A%0A%E2%9C%85%20Course%20curriculum%20and%20detailed%20module%20breakdown%0A%E2%9C%85%20FLYQ%20Drone%20Kit%20(ESP32-S3)%20specifications%0A%E2%9C%85%20Live%20session%20schedule%20and%20timing%0A%E2%9C%85%20Pricing%20and%20enrollment%20process%0A%E2%9C%85%20Certification%20details%0A%0APlease%20share%20complete%20information!" 
                           target="_blank"
                           class="bg-passion-yellow hover:bg-passion-gold text-black font-black px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 inline-flex items-center">
                            <i class="fab fa-whatsapp mr-2"></i>
                            Enroll Now
                        </a>
                    </div>
                    
                    <!-- Mobile Menu Button -->
                    <button id="mobile-menu-btn-drone" class="md:hidden text-white text-2xl">
                        <i class="fas fa-bars"></i>
                    </button>
                </div>
                
                <!-- Mobile Navigation -->
                <div id="mobile-menu-drone" class="hidden md:hidden pb-4">
                    <div class="flex flex-col space-y-2">
                        <a href="/" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            IoT & Robotics Internship
                        </a>
                        <a href="/drone-course" class="text-passion-yellow font-bold py-2 border-b border-white/10">
                            <i class="fas fa-drone mr-2"></i>Drone Course Overview
                        </a>
                        <a href="/drone-curriculum" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-book mr-2"></i>Drone Curriculum
                        </a>
                        <a href="/drone-course#faq" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-question-circle mr-2"></i>FAQs
                        </a>

                        <a href="https://flyqdrone.in" target="_blank" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            FLYQ Drones
                        </a>
                        <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20Drone%20Engineering%20%26%20Programmable%20Flight%20Course.%20I'd%20like%20to%20know%20more%20about%3A%0A%0A%E2%9C%85%20Course%20curriculum%20and%20detailed%20module%20breakdown%0A%E2%9C%85%20FLYQ%20Drone%20Kit%20(ESP32-S3)%20specifications%0A%E2%9C%85%20Live%20session%20schedule%20and%20timing%0A%E2%9C%85%20Pricing%20and%20enrollment%20process%0A%E2%9C%85%20Certification%20details%0A%0APlease%20share%20complete%20information!" 
                           target="_blank"
                           class="bg-passion-yellow text-black font-black px-6 py-3 rounded-full text-center mt-4">
                            <i class="fab fa-whatsapp mr-2"></i>Enroll via WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="pt-32 pb-20 bg-gradient-to-br from-drone-dark via-black to-drone-dark relative overflow-hidden">
            <div class="absolute inset-0 opacity-10">
                <div class="absolute top-20 left-10 w-72 h-72 bg-drone-blue rounded-full filter blur-3xl"></div>
                <div class="absolute bottom-20 right-10 w-96 h-96 bg-passion-yellow rounded-full filter blur-3xl"></div>
            </div>
            
            <div class="container mx-auto px-4 relative z-10">
                <div class="max-w-5xl mx-auto text-center">
                    <div class="inline-block mb-6 px-6 py-3 bg-drone-blue/20 border-2 border-drone-blue rounded-full">
                        <span class="text-drone-blue font-bold text-sm">
                            <i class="fas fa-drone mr-2"></i>8-WEEK INTENSIVE PROGRAM
                        </span>
                    </div>
                    
                    <h1 class="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
                        Drone Engineering &<br/>
                        <span class="text-passion-yellow">Programmable Flight</span>
                    </h1>
                    
                    <p class="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
                        Master the skies with hands-on drone design, programming, and flight.
                    </p>
                    
                    <div class="flex flex-wrap gap-4 justify-center mb-12">
                        <div class="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20">
                            <div class="text-passion-yellow text-2xl font-black">8 Weeks</div>
                            <div class="text-gray-300 text-sm">Live Training</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20">
                            <div class="text-passion-yellow text-2xl font-black">30+ Hours</div>
                            <div class="text-gray-300 text-sm">Expert Sessions</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-lg border border-white/20">
                            <div class="text-passion-yellow text-2xl font-black">FLYQ Kit</div>
                            <div class="text-gray-300 text-sm">ESP32-S3 Based</div>
                        </div>
                    </div>
                    
                    <div class="flex flex-wrap gap-4 justify-center">
                        <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20Drone%20Engineering%20%26%20Programmable%20Flight%20Course.%20I'd%20like%20to%20know%20more%20about%3A%0A%0A%E2%9C%85%20Course%20curriculum%20and%20detailed%20module%20breakdown%0A%E2%9C%85%20FLYQ%20Drone%20Kit%20(ESP32-S3)%20specifications%0A%E2%9C%85%20Live%20session%20schedule%20and%20timing%0A%E2%9C%85%20Pricing%20and%20enrollment%20process%0A%E2%9C%85%20Certification%20details%0A%0APlease%20share%20complete%20information!" 
                           target="_blank"
                           class="bg-passion-yellow hover:bg-passion-gold text-black font-black py-5 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center">
                            <i class="fas fa-rocket mr-3"></i>
                            Enroll Now
                        </a>
                        <a href="https://flyqdrone.in" 
                           target="_blank"
                           class="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border-2 border-white/30 font-bold py-5 px-10 rounded-full text-lg transition-all duration-300 inline-flex items-center">
                            <i class="fas fa-external-link-alt mr-3"></i>
                            Visit FLYQ Drones
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Course Description -->
        <section class="py-20 bg-white">
            <div class="container mx-auto px-4">
                <div class="max-w-4xl mx-auto">
                    <p class="text-lg text-gray-700 leading-relaxed mb-6">
                        This <strong>8-week intensive live online programme</strong> is tailored for makers, engineers, and tech enthusiasts who want to learn drone hardware + software from the ground up.
                    </p>
                    <p class="text-lg text-gray-700 leading-relaxed">
                        Using the <strong class="text-drone-blue">FLYQ platform</strong> built around the <strong>ESP32-S3</strong>, you'll build a drone, code it to perform missions, and gain industry-ready skills.
                    </p>
                </div>
            </div>
        </section>

        <!-- Program Highlights -->
        <section class="py-20 bg-gray-50">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <h2 class="text-4xl md:text-5xl font-black text-center mb-4 text-black">
                        Program Highlights
                    </h2>
                    <div class="h-2 w-32 bg-passion-yellow mx-auto mb-16 rounded-full"></div>
                    
                    <div class="grid md:grid-cols-2 gap-8">
                        <!-- Highlight 1 -->
                        <div class="bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-drone-blue transition-all duration-300">
                            <div class="text-4xl mb-4">🚀</div>
                            <h3 class="text-2xl font-black mb-4 text-drone-dark">8 Weeks of Live Sessions</h3>
                            <p class="text-gray-700 leading-relaxed">
                                Expert-led interactive classes covering flight mechanics, electronics assembly, embedded programming, autonomous missions.
                            </p>
                            <a href="https://flyqdrone.in" target="_blank" class="text-drone-blue hover:text-drone-dark font-semibold mt-4 inline-flex items-center">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                        
                        <!-- Highlight 2 -->
                        <div class="bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-drone-blue transition-all duration-300">
                            <div class="text-4xl mb-4">🛠</div>
                            <h3 class="text-2xl font-black mb-4 text-drone-dark">Hands-On Build & Fly</h3>
                            <p class="text-gray-700 leading-relaxed">
                                Assemble your own FLYQ drone, configure hardware & firmware, test your own flight control code.
                            </p>
                            <a href="https://flyqdrone.in" target="_blank" class="text-drone-blue hover:text-drone-dark font-semibold mt-4 inline-flex items-center">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                        
                        <!-- Highlight 3 -->
                        <div class="bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-drone-blue transition-all duration-300">
                            <div class="text-4xl mb-4">💻</div>
                            <h3 class="text-2xl font-black mb-4 text-drone-dark">Multi-Language Programming</h3>
                            <p class="text-gray-700 leading-relaxed">
                                Learn to work with Arduino, MicroPython, ESP-IDF on the ESP32-S3 controller.
                            </p>
                            <a href="https://flyqdrone.in" target="_blank" class="text-drone-blue hover:text-drone-dark font-semibold mt-4 inline-flex items-center">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                        
                        <!-- Highlight 4 -->
                        <div class="bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-drone-blue transition-all duration-300">
                            <div class="text-4xl mb-4">📐</div>
                            <h3 class="text-2xl font-black mb-4 text-drone-dark">Open-Source Platform</h3>
                            <p class="text-gray-700 leading-relaxed">
                                Access full schematics, code and expand payloads & sensors (I²C, SPI, UART) for your drone projects.
                            </p>
                            <a href="https://flyqdrone.in" target="_blank" class="text-drone-blue hover:text-drone-dark font-semibold mt-4 inline-flex items-center">
                                Learn More <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                        
                        <!-- Highlight 5 -->
                        <div class="bg-white p-8 rounded-2xl shadow-lg border-2 border-transparent hover:border-drone-blue transition-all duration-300 md:col-span-2">
                            <div class="text-4xl mb-4">🎓</div>
                            <h3 class="text-2xl font-black mb-4 text-drone-dark">Certification & Career Path</h3>
                            <p class="text-gray-700 leading-relaxed">
                                Finish with a project (e.g., autonomous flight, computer-vision assist) and get a certificate to show your ability with drone systems.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Who Should Enroll -->
        <section class="py-20 bg-drone-dark text-white">
            <div class="container mx-auto px-4">
                <div class="max-w-4xl mx-auto">
                    <h2 class="text-4xl md:text-5xl font-black text-center mb-4">
                        Who Should Enroll
                    </h2>
                    <div class="h-2 w-32 bg-passion-yellow mx-auto mb-16 rounded-full"></div>
                    
                    <div class="space-y-6">
                        <div class="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-drone-blue transition-all">
                            <div class="flex items-start">
                                <div class="text-passion-yellow text-2xl mr-4">
                                    <i class="fas fa-graduation-cap"></i>
                                </div>
                                <div>
                                    <h3 class="text-xl font-bold mb-2">Engineering & Tech Students</h3>
                                    <p class="text-gray-300">Ready for an edge in IoT/robotics. Gain practical skills that set you apart in the job market.</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-drone-blue transition-all">
                            <div class="flex items-start">
                                <div class="text-passion-yellow text-2xl mr-4">
                                    <i class="fas fa-wrench"></i>
                                </div>
                                <div>
                                    <h3 class="text-xl font-bold mb-2">Hobbyists & Makers</h3>
                                    <p class="text-gray-300">Wanting to learn drone design + code, not just fly ready-made models. Build from scratch and understand every component.</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="bg-white/5 backdrop-blur-sm p-6 rounded-xl border border-white/10 hover:border-drone-blue transition-all">
                            <div class="flex items-start">
                                <div class="text-passion-yellow text-2xl mr-4">
                                    <i class="fas fa-briefcase"></i>
                                </div>
                                <div>
                                    <h3 class="text-xl font-bold mb-2">Career-Focused Professionals</h3>
                                    <p class="text-gray-300">Aiming to enter industries such as inspection, mapping, robotics research where drones and embedded systems meet.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Program Details -->
        <section class="py-20 bg-white">
            <div class="container mx-auto px-4">
                <div class="max-w-5xl mx-auto">
                    <h2 class="text-4xl md:text-5xl font-black text-center mb-4 text-black">
                        Program Details
                    </h2>
                    <div class="h-2 w-32 bg-passion-yellow mx-auto mb-16 rounded-full"></div>
                    
                    <div class="grid md:grid-cols-2 gap-8 mb-12">
                        <div class="bg-gradient-to-br from-drone-blue to-drone-dark p-8 rounded-2xl text-white shadow-xl">
                            <div class="text-passion-yellow text-3xl mb-4">
                                <i class="fas fa-calendar-alt"></i>
                            </div>
                            <h3 class="text-2xl font-black mb-3">Duration</h3>
                            <p class="text-xl">8 weeks (approx 30 sessions)</p>
                            <a href="https://flyqdrone.in" target="_blank" class="text-passion-yellow hover:text-white font-semibold mt-4 inline-flex items-center">
                                View Schedule <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                        
                        <div class="bg-gradient-to-br from-gray-800 to-black p-8 rounded-2xl text-white shadow-xl">
                            <div class="text-passion-yellow text-3xl mb-4">
                                <i class="fas fa-laptop-code"></i>
                            </div>
                            <h3 class="text-2xl font-black mb-3">Mode</h3>
                            <p class="text-xl">Live online + hardware kit shipped to you</p>
                            <a href="https://flyqdrone.in" target="_blank" class="text-passion-yellow hover:text-white font-semibold mt-4 inline-flex items-center">
                                Platform Details <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                    
                    <div class="grid md:grid-cols-2 gap-8">
                        <div class="bg-gray-50 p-8 rounded-2xl border-2 border-gray-200">
                            <div class="text-green-600 text-3xl mb-4">
                                <i class="fas fa-check-circle"></i>
                            </div>
                            <h3 class="text-xl font-black mb-3">No Prerequisites</h3>
                            <p class="text-gray-700">No prior drone experience required — starts from basics and builds up.</p>
                            <a href="https://flyqdrone.in" target="_blank" class="text-drone-blue hover:text-drone-dark font-semibold mt-4 inline-flex items-center">
                                Course Structure <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                        
                        <div class="bg-gray-50 p-8 rounded-2xl border-2 border-gray-200">
                            <div class="text-drone-blue text-3xl mb-4">
                                <i class="fas fa-box-open"></i>
                            </div>
                            <h3 class="text-xl font-black mb-3">Kit & Hardware</h3>
                            <p class="text-gray-700">Own your FLYQ drone kit featuring the ESP32-S3 flight controller, motors, propellers and expansion capabilities.</p>
                            <a href="https://flyqdrone.in" target="_blank" class="text-drone-blue hover:text-drone-dark font-semibold mt-4 inline-flex items-center">
                                Kit Details <i class="fas fa-arrow-right ml-2"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- What You'll Build Section -->
        <section id="projects" class="py-20 bg-white">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-black mb-4">What You'll Build</h2>
                        <p class="text-xl text-gray-600">Real projects you'll create during the course</p>
                    </div>
                    
                    <div class="grid md:grid-cols-3 gap-8">
                        <!-- Project 1: Autonomous Delivery Drone -->
                        <div class="bg-gradient-to-br from-blue-50 to-white rounded-2xl overflow-hidden shadow-lg border-2 border-blue-200 hover:shadow-2xl transition-all">
                            <div class="h-48 bg-gradient-to-br from-blue-500 to-blue-700 relative overflow-hidden">
                                <img src="https://sspark.genspark.ai/cfimages?u1=FUIX8TFf1d0Y%2Bpc8KXZEZ%2BAOIcEjLusAxXlrGbXoqAMzheoMdTn5WSsqrsVKSRCCJTC4IE1NWVQnlprOCbAj74nngYOgtl4%2B0tRFbXDNQr7HWBxt7g3xueN1e5bKitjwiTWssaho%2Bo5wMuI790SXL1iVRjSHJgr4pIXezD4l7HrSPyBVAHw%2FThqM8l3jdxZIYpYR%2BJVMhw5XlidBWbhnZzx0QybnY3IHvhN29aFE&u2=G9A%2B66mF6tcl%2FKm1&width=2560" 
                                     alt="Autonomous Delivery Drone" 
                                     class="w-full h-full object-cover opacity-80">
                                <div class="absolute inset-0 bg-gradient-to-t from-blue-900/90 to-transparent"></div>
                                <div class="absolute bottom-4 left-4 right-4">
                                    <h3 class="text-white font-black text-xl mb-2">Autonomous Delivery Drone</h3>
                                </div>
                            </div>
                            <div class="p-6">
                                <ul class="space-y-2 text-gray-700">
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-blue-600 mt-1 mr-3"></i>
                                        <span>GPS-based waypoint navigation</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-blue-600 mt-1 mr-3"></i>
                                        <span>Package drop mechanism</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-blue-600 mt-1 mr-3"></i>
                                        <span>Return-to-home automation</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <!-- Project 2: Infrastructure Inspection Drone -->
                        <div class="bg-gradient-to-br from-green-50 to-white rounded-2xl overflow-hidden shadow-lg border-2 border-green-200 hover:shadow-2xl transition-all">
                            <div class="h-48 bg-gradient-to-br from-green-500 to-green-700 relative overflow-hidden">
                                <img src="https://sspark.genspark.ai/cfimages?u1=aIJ23Kj0p2M7SMZ%2Fz4hnNfS5AkMppQ%2F5iniBifJuo%2F4HHPtusIratZNYlotps3BaOfCQZfCvWCOly7JM0lhOwJlVy6nPvd%2B4EcDl8D3o1g7N114cGldkNoKmlBNwgtBm2dL9QBmN9EIlCQfDyK9%2Bej6jvY7UWMciy2rr2fnZBjHuaYR3roFCn3zwqv8YhUxup7Wr&u2=lRvcyoLIRCAvR8Ds&width=2560" 
                                     alt="Infrastructure Inspection Drone" 
                                     class="w-full h-full object-cover opacity-80">
                                <div class="absolute inset-0 bg-gradient-to-t from-green-900/90 to-transparent"></div>
                                <div class="absolute bottom-4 left-4 right-4">
                                    <h3 class="text-white font-black text-xl mb-2">Inspection Drone</h3>
                                </div>
                            </div>
                            <div class="p-6">
                                <ul class="space-y-2 text-gray-700">
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-green-600 mt-1 mr-3"></i>
                                        <span>Camera-based visual inspection</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-green-600 mt-1 mr-3"></i>
                                        <span>Automated patrol routes</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-green-600 mt-1 mr-3"></i>
                                        <span>Real-time data streaming</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        <!-- Project 3: Aerial Mapping Drone -->
                        <div class="bg-gradient-to-br from-purple-50 to-white rounded-2xl overflow-hidden shadow-lg border-2 border-purple-200 hover:shadow-2xl transition-all">
                            <div class="h-48 bg-gradient-to-br from-purple-500 to-purple-700 relative overflow-hidden">
                                <img src="https://sspark.genspark.ai/cfimages?u1=OdMLR1zfSrfbn0iUmLuYbaszG4v1bFPWcbfKlRhcMCNXYb7qcyelyhdYgA8VS2u8ML1k9%2FWr67WP7tggakypS4%2Bfg37BEiSO4E6UVJR0FyX8FDLcuRXSqoo9XMbRPqmegyfdOaPYvdscos%2BAf9Ezp3OG&u2=w5lETGy4RvIPn32P&width=2560" 
                                     alt="Aerial Mapping Drone" 
                                     class="w-full h-full object-cover opacity-80">
                                <div class="absolute inset-0 bg-gradient-to-t from-purple-900/90 to-transparent"></div>
                                <div class="absolute bottom-4 left-4 right-4">
                                    <h3 class="text-white font-black text-xl mb-2">Mapping & Surveillance</h3>
                                </div>
                            </div>
                            <div class="p-6">
                                <ul class="space-y-2 text-gray-700">
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-purple-600 mt-1 mr-3"></i>
                                        <span>Grid-based area coverage</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-purple-600 mt-1 mr-3"></i>
                                        <span>Image stitching & processing</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check-circle text-purple-600 mt-1 mr-3"></i>
                                        <span>3D terrain modeling basics</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- FAQ Section -->
        <section id="faq" class="py-20 bg-gray-50">
            <div class="container mx-auto px-4">
                <div class="max-w-4xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl md:text-5xl font-black mb-4">Frequently Asked Questions</h2>
                        <p class="text-xl text-gray-600">Everything you need to know about the course</p>
                    </div>
                    
                    <div class="space-y-4">
                        <!-- FAQ 1 -->
                        <div class="bg-white rounded-xl shadow-md overflow-hidden border-2 border-gray-200">
                            <button class="w-full px-6 py-6 text-left font-bold text-lg flex items-center justify-between hover:bg-gray-50 transition-colors"
                                    onclick="this.parentElement.querySelector('.faq-answer').classList.toggle('hidden'); this.querySelector('.faq-icon').classList.toggle('rotate-180')">
                                <span class="text-gray-900">What is included in the FLYQ Drone Kit?</span>
                                <i class="fas fa-chevron-down faq-icon transition-transform text-passion-yellow"></i>
                            </button>
                            <div class="faq-answer hidden px-6 pb-6 text-gray-700">
                                <p class="mb-3">The FLYQ Drone Kit includes:</p>
                                <ul class="space-y-2 ml-6">
                                    <li>• ESP32-S3 Flight Controller (dual-core processor)</li>
                                    <li>• 4x Brushless Motors (1104 7500KV)</li>
                                    <li>• 4x Electronic Speed Controllers (ESCs)</li>
                                    <li>• Quadcopter Frame (Carbon Fiber)</li>
                                    <li>• LiPo Battery (3.7V 600mAh) with Charger</li>
                                    <li>• IMU Sensor (MPU6050 - Gyroscope + Accelerometer)</li>
                                    <li>• Barometer (BMP280 for altitude hold)</li>
                                    <li>• Propellers Set</li>
                                    <li>• Programming Cable (USB-C)</li>
                                    <li>• Assembly Tools & Manual</li>
                                </ul>
                            </div>
                        </div>

                        <!-- FAQ 2 -->
                        <div class="bg-white rounded-xl shadow-md overflow-hidden border-2 border-gray-200">
                            <button class="w-full px-6 py-6 text-left font-bold text-lg flex items-center justify-between hover:bg-gray-50 transition-colors"
                                    onclick="this.parentElement.querySelector('.faq-answer').classList.toggle('hidden'); this.querySelector('.faq-icon').classList.toggle('rotate-180')">
                                <span class="text-gray-900">Do I need prior programming experience?</span>
                                <i class="fas fa-chevron-down faq-icon transition-transform text-passion-yellow"></i>
                            </button>
                            <div class="faq-answer hidden px-6 pb-6 text-gray-700">
                                <p>Basic programming knowledge is recommended but not mandatory. We start with fundamentals of C/C++ and Arduino IDE. If you've done any coding before (Python, JavaScript, etc.), you'll adapt quickly. Complete beginners will get extra support and resources.</p>
                            </div>
                        </div>

                        <!-- FAQ 3 -->
                        <div class="bg-white rounded-xl shadow-md overflow-hidden border-2 border-gray-200">
                            <button class="w-full px-6 py-6 text-left font-bold text-lg flex items-center justify-between hover:bg-gray-50 transition-colors"
                                    onclick="this.parentElement.querySelector('.faq-answer').classList.toggle('hidden'); this.querySelector('.faq-icon').classList.toggle('rotate-180')">
                                <span class="text-gray-900">What is the course schedule and duration?</span>
                                <i class="fas fa-chevron-down faq-icon transition-transform text-passion-yellow"></i>
                            </button>
                            <div class="faq-answer hidden px-6 pb-6 text-gray-700">
                                <p class="mb-3"><strong>Duration:</strong> 8 weeks (2 months)</p>
                                <p class="mb-3"><strong>Format:</strong> Live online sessions + self-paced projects</p>
                                <p class="mb-3"><strong>Schedule:</strong></p>
                                <ul class="space-y-2 ml-6">
                                    <li>• 3-4 live sessions per week (weekends + 2 weekday evenings)</li>
                                    <li>• Each session: 1.5-2 hours</li>
                                    <li>• Total: 30+ hours of instruction</li>
                                    <li>• Recordings available for registered students</li>
                                </ul>
                            </div>
                        </div>

                        <!-- FAQ 4 -->
                        <div class="bg-white rounded-xl shadow-md overflow-hidden border-2 border-gray-200">
                            <button class="w-full px-6 py-6 text-left font-bold text-lg flex items-center justify-between hover:bg-gray-50 transition-colors"
                                    onclick="this.parentElement.querySelector('.faq-answer').classList.toggle('hidden'); this.querySelector('.faq-icon').classList.toggle('rotate-180')">
                                <span class="text-gray-900">Will I get certification after completion?</span>
                                <i class="fas fa-chevron-down faq-icon transition-transform text-passion-yellow"></i>
                            </button>
                            <div class="faq-answer hidden px-6 pb-6 text-gray-700">
                                <p class="mb-3">Yes! Upon successful completion, you will receive:</p>
                                <ul class="space-y-2 ml-6">
                                    <li>• <strong>PassionBots Certification</strong> - Course Completion Certificate</li>
                                    <li>• <strong>FLYQ Developer Badge</strong> - For completing all modules</li>
                                    <li>• <strong>Capstone Project Certificate</strong> - For final project submission</li>
                                    <li>• LinkedIn-ready credentials</li>
                                    <li>• Portfolio-worthy projects to showcase</li>
                                </ul>
                            </div>
                        </div>

                        <!-- FAQ 5 -->
                        <div class="bg-white rounded-xl shadow-md overflow-hidden border-2 border-gray-200">
                            <button class="w-full px-6 py-6 text-left font-bold text-lg flex items-center justify-between hover:bg-gray-50 transition-colors"
                                    onclick="this.parentElement.querySelector('.faq-answer').classList.toggle('hidden'); this.querySelector('.faq-icon').classList.toggle('rotate-180')">
                                <span class="text-gray-900">What are the system requirements for programming?</span>
                                <i class="fas fa-chevron-down faq-icon transition-transform text-passion-yellow"></i>
                            </button>
                            <div class="faq-answer hidden px-6 pb-6 text-gray-700">
                                <p class="mb-3"><strong>Computer Requirements:</strong></p>
                                <ul class="space-y-2 ml-6">
                                    <li>• Windows 10/11, macOS 10.15+, or Ubuntu 20.04+</li>
                                    <li>• 4GB RAM minimum (8GB recommended)</li>
                                    <li>• 10GB free disk space</li>
                                    <li>• USB-C or USB-A port</li>
                                    <li>• Stable internet connection for live sessions</li>
                                </ul>
                                <p class="mt-3"><strong>Software:</strong> Arduino IDE, PlatformIO, Python 3.x (all free and open-source)</p>
                            </div>
                        </div>

                        <!-- FAQ 6 -->
                        <div class="bg-white rounded-xl shadow-md overflow-hidden border-2 border-gray-200">
                            <button class="w-full px-6 py-6 text-left font-bold text-lg flex items-center justify-between hover:bg-gray-50 transition-colors"
                                    onclick="this.parentElement.querySelector('.faq-answer').classList.toggle('hidden'); this.querySelector('.faq-icon').classList.toggle('rotate-180')">
                                <span class="text-gray-900">Is the drone kit mine to keep after the course?</span>
                                <i class="fas fa-chevron-down faq-icon transition-transform text-passion-yellow"></i>
                            </button>
                            <div class="faq-answer hidden px-6 pb-6 text-gray-700">
                                <p>Yes, absolutely! The FLYQ Drone Kit is yours to keep permanently. You can continue experimenting, building new projects, and even modify it for your own innovations. We also provide lifetime access to course materials and community support.</p>
                            </div>
                        </div>

                        <!-- FAQ 7 -->
                        <div class="bg-white rounded-xl shadow-md overflow-hidden border-2 border-gray-200">
                            <button class="w-full px-6 py-6 text-left font-bold text-lg flex items-center justify-between hover:bg-gray-50 transition-colors"
                                    onclick="this.parentElement.querySelector('.faq-answer').classList.toggle('hidden'); this.querySelector('.faq-icon').classList.toggle('rotate-180')">
                                <span class="text-gray-900">Can I get help if I'm stuck during the course?</span>
                                <i class="fas fa-chevron-down faq-icon transition-transform text-passion-yellow"></i>
                            </button>
                            <div class="faq-answer hidden px-6 pb-6 text-gray-700">
                                <p class="mb-3">Yes! We provide comprehensive support:</p>
                                <ul class="space-y-2 ml-6">
                                    <li>• <strong>Live Q&A Sessions:</strong> Ask questions directly during classes</li>
                                    <li>• <strong>WhatsApp Support Group:</strong> Active community of students and mentors</li>
                                    <li>• <strong>1-on-1 Doubt Clearing:</strong> Schedule personal sessions if needed</li>
                                    <li>• <strong>Email Support:</strong> Get detailed written responses</li>
                                    <li>• <strong>Project Reviews:</strong> Get feedback on your code and designs</li>
                                </ul>
                            </div>
                        </div>

                        <!-- FAQ 8 -->
                        <div class="bg-white rounded-xl shadow-md overflow-hidden border-2 border-gray-200">
                            <button class="w-full px-6 py-6 text-left font-bold text-lg flex items-center justify-between hover:bg-gray-50 transition-colors"
                                    onclick="this.parentElement.querySelector('.faq-answer').classList.toggle('hidden'); this.querySelector('.faq-icon').classList.toggle('rotate-180')">
                                <span class="text-gray-900">What career opportunities exist after this course?</span>
                                <i class="fas fa-chevron-down faq-icon transition-transform text-passion-yellow"></i>
                            </button>
                            <div class="faq-answer hidden px-6 pb-6 text-gray-700">
                                <p class="mb-3">Drone technology is one of the fastest-growing fields. Career paths include:</p>
                                <ul class="space-y-2 ml-6">
                                    <li>• Drone Software Engineer</li>
                                    <li>• Flight Control Systems Developer</li>
                                    <li>• Robotics Engineer</li>
                                    <li>• Embedded Systems Developer</li>
                                    <li>• UAV Research & Development</li>
                                    <li>• Autonomous Systems Engineer</li>
                                    <li>• Drone Service Provider/Entrepreneur</li>
                                </ul>
                                <p class="mt-3">We also provide industry connections and internship referrals for top performers.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-20 bg-gradient-to-r from-drone-dark to-black text-white relative overflow-hidden">
            <div class="absolute inset-0 opacity-10">
                <div class="absolute top-0 left-0 w-96 h-96 bg-passion-yellow rounded-full filter blur-3xl"></div>
                <div class="absolute bottom-0 right-0 w-96 h-96 bg-drone-blue rounded-full filter blur-3xl"></div>
            </div>
            
            <div class="container mx-auto px-4 relative z-10">
                <div class="max-w-3xl mx-auto text-center">
                    <h2 class="text-4xl md:text-5xl font-black mb-6">
                        Ready to Master Drone Engineering?
                    </h2>
                    <p class="text-xl text-gray-300 mb-10">
                        Join the next batch and start building your own programmable drones
                    </p>
                    
                    <div class="flex flex-wrap gap-4 justify-center">
                        <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20Drone%20Engineering%20%26%20Programmable%20Flight%20Course.%20I'd%20like%20to%20know%20more%20about%3A%0A%0A%E2%9C%85%20Course%20curriculum%20and%20detailed%20module%20breakdown%0A%E2%9C%85%20FLYQ%20Drone%20Kit%20(ESP32-S3)%20specifications%0A%E2%9C%85%20Live%20session%20schedule%20and%20timing%0A%E2%9C%85%20Pricing%20and%20enrollment%20process%0A%E2%9C%85%20Certification%20details%0A%0APlease%20share%20complete%20information!" 
                           target="_blank"
                           class="bg-passion-yellow hover:bg-passion-gold text-black font-black py-6 px-12 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl inline-flex items-center">
                            <i class="fas fa-comments mr-3"></i>
                            Get Course Details via WhatsApp
                        </a>
                    </div>
                    
                    <div class="mt-8 text-gray-400">
                        <p><i class="fas fa-phone mr-2"></i>+91 91373 61474</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-black text-white py-12 border-t border-white/10">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <div class="grid md:grid-cols-3 gap-8 mb-8">
                        <div>
                            <h3 class="text-xl font-black mb-4 text-passion-yellow">PassionBots</h3>
                            <p class="text-gray-400">Building future engineers through hands-on technology education.</p>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4">Quick Links</h4>
                            <ul class="space-y-2 text-gray-400">
                                <li><a href="/" class="hover:text-passion-yellow transition-colors">IoT & Robotics Internship</a></li>
                                <li><a href="/drone-course" class="hover:text-passion-yellow transition-colors">Drone Engineering Course</a></li>
                                <li><a href="https://flyqdrone.in" target="_blank" class="hover:text-passion-yellow transition-colors">FLYQ Drones</a></li>
                            </ul>
                        </div>
                        <div>
                            <h4 class="font-bold mb-4">Contact</h4>
                            <ul class="space-y-2 text-gray-400">
                                <li><i class="fas fa-phone mr-2"></i>+91 91373 61474</li>
                                <li><i class="fas fa-envelope mr-2"></i>info@passionbots.in</li>
                                <li><i class="fas fa-globe mr-2"></i>www.passionbots.in</li>
                            </ul>
                        </div>
                    </div>
                    <div class="text-center pt-8 border-t border-white/10 text-gray-400">
                        <p>&copy; 2025 PassionBots. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>

        <script src="/static/app.js"></script>
        <script>
          // Mobile menu toggle for drone course page
          document.getElementById('mobile-menu-btn-drone').addEventListener('click', function() {
            const menu = document.getElementById('mobile-menu-drone');
            const icon = this.querySelector('i');
            menu.classList.toggle('hidden');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
          });
        </script>
    </body>
    </html>
  `)
})

// Helper function for generating module HTML (server-side)
function generateModuleHTML(num: number, title: string, color: string, sections: Array<{title: string, items: string[]}>, images?: Array<{url: string, alt: string, title: string}>) {
  const colors: Record<string, {bg: string, border: string, text: string, icon: string}> = {
    blue: { bg: "bg-blue-50", border: "border-blue-500", text: "text-blue-600", icon: "bg-blue-500" },
    green: { bg: "bg-green-50", border: "border-green-500", text: "text-green-600", icon: "bg-green-500" },
    purple: { bg: "bg-purple-50", border: "border-purple-500", text: "text-purple-600", icon: "bg-purple-500" },
    orange: { bg: "bg-orange-50", border: "border-orange-500", text: "text-orange-600", icon: "bg-orange-500" },
    red: { bg: "bg-red-50", border: "border-red-500", text: "text-red-600", icon: "bg-red-500" },
    cyan: { bg: "bg-cyan-50", border: "border-cyan-500", text: "text-cyan-600", icon: "bg-cyan-500" },
    pink: { bg: "bg-pink-50", border: "border-pink-500", text: "text-pink-600", icon: "bg-pink-500" },
    yellow: { bg: "bg-yellow-50", border: "border-yellow-500", text: "text-yellow-600", icon: "bg-yellow-500" }
  };
  
  const c = colors[color];
  
  return `
    <div class="module-card bg-white rounded-2xl shadow-lg border-2 ${c.border} overflow-hidden">
      <div class="bg-gradient-to-r from-gray-900 to-black text-white p-6">
        <div class="flex items-center">
          <div class="${c.icon} w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-xl mr-4">
            ${num}
          </div>
          <div>
            <div class="text-sm text-gray-400 font-semibold">MODULE ${num}</div>
            <h3 class="text-2xl font-black">${title}</h3>
          </div>
        </div>
      </div>
      
      <div class="p-8">
        ${sections.map(section => `
          <div class="mb-8 last:mb-0">
            <h4 class="text-lg font-black ${c.text} mb-3">${section.title}</h4>
            <ul class="space-y-2">
              ${section.items.map(item => `
                <li class="flex items-start">
                  <i class="fas fa-check-circle ${c.text} mt-1 mr-3 flex-shrink-0"></i>
                  <span class="text-gray-700">${item}</span>
                </li>
              `).join('')}
            </ul>
          </div>
        `).join('')}
        
        ${images && images.length > 0 ? `
          <div class="mt-8 pt-8 border-t-2 ${c.border}">
            <h4 class="text-lg font-black ${c.text} mb-4">
              <i class="fas fa-images mr-2"></i>Example Project Showcase
            </h4>
            <div class="grid md:grid-cols-3 gap-4">
              ${images.map(img => `
                <div class="rounded-xl overflow-hidden shadow-md border-2 ${c.border} hover:shadow-xl transition-all transform hover:scale-105">
                  <div class="h-32 overflow-hidden bg-gray-100">
                    <img src="${img.url}" alt="${img.alt}" class="w-full h-full object-cover">
                  </div>
                  <div class="p-3 ${c.bg}">
                    <p class="text-sm font-bold ${c.text}">${img.title}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

// Drone Course Curriculum Page
app.get('/drone-curriculum', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Drone Engineering Curriculum | 8 Weeks Program | PassionBots</title>
        <meta name="description" content="Complete 8-week drone engineering curriculum with ESP32-S3 FLYQ platform. From fundamentals to autonomous flight.">
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
        <style>
          body { font-family: 'Inter', sans-serif; }
          .module-card { transition: all 0.3s; }
          .module-card:hover { transform: translateY(-4px); }
        </style>
    </head>
    <body class="bg-gray-50">
        
        <!-- Global Navigation -->
        <nav class="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-passion-yellow/20">
            <div class="container mx-auto px-4">
                <div class="flex items-center justify-between h-20">
                    <!-- Logo -->
                    <a href="/" class="flex items-center space-x-2">
                        <span class="text-2xl font-black text-white">Passion<span class="text-passion-yellow">Bots</span></span>
                    </a>
                    
                    <!-- Desktop Navigation -->
                    <div class="hidden md:flex items-center space-x-8">
                        <a href="/" class="text-white hover:text-passion-yellow transition-colors font-semibold">
                            IoT & Robotics
                        </a>
                        <div class="relative group">
                            <button class="text-passion-yellow font-bold flex items-center">
                                Drone Course
                                <i class="fas fa-chevron-down ml-2 text-xs"></i>
                            </button>
                            <!-- Dropdown Menu -->
                            <div class="absolute top-full left-0 mt-2 w-64 bg-black/95 backdrop-blur-sm border-2 border-passion-yellow/20 rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <div class="p-2">
                                    <a href="/drone-course" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-drone mr-3"></i>Course Overview
                                    </a>
                                    <a href="/drone-curriculum" class="block px-4 py-3 text-passion-yellow font-bold bg-passion-yellow/10 rounded-lg">
                                        <i class="fas fa-book mr-3"></i>Full Curriculum
                                    </a>
                                    <a href="/drone-course#faq" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-question-circle mr-3"></i>FAQs
                                    </a>
                                    <a href="/drone-course#projects" class="block px-4 py-3 text-white hover:bg-passion-yellow/10 hover:text-passion-yellow rounded-lg transition-colors">
                                        <i class="fas fa-rocket mr-3"></i>Projects
                                    </a>
                                </div>
                            </div>
                        </div>

                        <a href="https://flyqdrone.in" target="_blank" class="text-white hover:text-passion-yellow transition-colors font-semibold">
                            FLYQ Drones
                        </a>
                    </div>
                    
                    <!-- CTA Button -->
                    <div class="hidden md:block">
                        <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20Drone%20Engineering%20%26%20Programmable%20Flight%20Course.%20I'd%20like%20to%20know%20more%20about%3A%0A%0A%E2%9C%85%20Course%20curriculum%20and%20detailed%20module%20breakdown%0A%E2%9C%85%20FLYQ%20Drone%20Kit%20(ESP32-S3)%20specifications%0A%E2%9C%85%20Live%20session%20schedule%20and%20timing%0A%E2%9C%85%20Pricing%20and%20enrollment%20process%0A%E2%9C%85%20Certification%20details%0A%0APlease%20share%20complete%20information!" 
                           target="_blank"
                           class="bg-passion-yellow hover:bg-passion-gold text-black font-black px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 inline-flex items-center">
                            <i class="fab fa-whatsapp mr-2"></i>
                            Enroll Now
                        </a>
                    </div>
                    
                    <!-- Mobile Menu Button -->
                    <button id="mobile-menu-btn-curriculum" class="md:hidden text-white text-2xl">
                        <i class="fas fa-bars"></i>
                    </button>
                </div>
                
                <!-- Mobile Navigation -->
                <div id="mobile-menu-curriculum" class="hidden md:hidden pb-4">
                    <div class="flex flex-col space-y-2">
                        <a href="/" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            IoT & Robotics Internship
                        </a>
                        <a href="/drone-course" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-drone mr-2"></i>Drone Course Overview
                        </a>
                        <a href="/drone-curriculum" class="text-passion-yellow font-bold py-2 border-b border-white/10">
                            <i class="fas fa-book mr-2"></i>Drone Curriculum
                        </a>
                        <a href="/drone-course#faq" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            <i class="fas fa-question-circle mr-2"></i>FAQs
                        </a>

                        <a href="https://flyqdrone.in" target="_blank" class="text-white hover:text-passion-yellow transition-colors font-semibold py-2 border-b border-white/10">
                            FLYQ Drones
                        </a>
                        <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20Drone%20Engineering%20%26%20Programmable%20Flight%20Course.%20I'd%20like%20to%20know%20more%20about%3A%0A%0A%E2%9C%85%20Course%20curriculum%20and%20detailed%20module%20breakdown%0A%E2%9C%85%20FLYQ%20Drone%20Kit%20(ESP32-S3)%20specifications%0A%E2%9C%85%20Live%20session%20schedule%20and%20timing%0A%E2%9C%85%20Pricing%20and%20enrollment%20process%0A%E2%9C%85%20Certification%20details%0A%0APlease%20share%20complete%20information!" 
                           target="_blank"
                           class="bg-passion-yellow text-black font-black px-6 py-3 rounded-full text-center mt-4">
                            <i class="fab fa-whatsapp mr-2"></i>Enroll via WhatsApp
                        </a>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Hero -->
        <section class="pt-24 pb-16 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <div class="grid md:grid-cols-2 gap-12 items-center">
                        <!-- Left: Text Content -->
                        <div>
                            <div class="inline-block mb-4 px-4 py-2 bg-blue-600/20 border border-blue-500 rounded-full">
                                <span class="text-blue-400 font-bold text-sm">8 WEEKS • LIVE ONLINE</span>
                            </div>
                            <h1 class="text-4xl md:text-6xl font-black mb-4">
                                Complete Curriculum
                            </h1>
                            <p class="text-xl text-gray-300 mb-8">
                                Hands-on with FLYQ Drone (ESP32-S3)
                            </p>
                            <div class="flex flex-wrap gap-4 text-sm mb-8">
                                <div class="bg-white/10 px-4 py-2 rounded-lg">
                                    <i class="fas fa-check-circle text-green-400 mr-2"></i>8 Comprehensive Modules
                                </div>
                                <div class="bg-white/10 px-4 py-2 rounded-lg">
                                    <i class="fas fa-check-circle text-green-400 mr-2"></i>30+ Live Sessions
                                </div>
                                <div class="bg-white/10 px-4 py-2 rounded-lg">
                                    <i class="fas fa-check-circle text-green-400 mr-2"></i>Capstone Project
                                </div>
                            </div>
                            <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20Drone%20Engineering%20%26%20Programmable%20Flight%20Course.%20I'd%20like%20to%20know%20more%20about%3A%0A%0A%E2%9C%85%20Course%20curriculum%20and%20detailed%20module%20breakdown%0A%E2%9C%85%20FLYQ%20Drone%20Kit%20(ESP32-S3)%20specifications%0A%E2%9C%85%20Live%20session%20schedule%20and%20timing%0A%E2%9C%85%20Pricing%20and%20enrollment%20process%0A%E2%9C%85%20Certification%20details%0A%0APlease%20share%20complete%20information!" 
                               class="inline-block bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-bold transition-all transform hover:scale-105">
                                <i class="fab fa-whatsapp mr-2"></i>Enroll via WhatsApp
                            </a>
                        </div>
                        
                        <!-- Right: FLYQ Drone Images Gallery -->
                        <div class="grid grid-cols-2 gap-4">
                            <div class="col-span-2 bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border-2 border-yellow-500/30">
                                <img src="https://sspark.genspark.ai/cfimages?u1=sqf3qHrNsyZsI8%2BqIndAsm7fd0g%2BzoSqSJh95iBb1%2FNDOB8ZBziI9YkrzCtYM%2BnJO1xhIT%2Fj2J%2FkD96kvabZk%2FvdLxE%3D&u2=%2ByyY6dKJn4g9WF5r&width=2560" 
                                     alt="ESP32-S3 Programmable Drone" 
                                     class="w-full h-64 object-cover">
                                <div class="p-4 bg-gradient-to-r from-blue-600/30 to-purple-600/30">
                                    <p class="text-sm font-bold"><i class="fas fa-microchip mr-2"></i>ESP32-S3 Powered</p>
                                </div>
                            </div>
                            <div class="bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border border-yellow-500/20">
                                <img src="https://sspark.genspark.ai/cfimages?u1=DKPwssF84dqIDCo3evesI8EsyItkL0tEVffZSvSUMrDMlFxSfBNZjCQW4NbtDOBA4vYX4rc9jE2nrzNTiK4MU4IOARIbHct0Q2gkH5ngEkbjalWQKPm7pXO0XJrgazU3F%2BA%2BTjOFJBA6fA%3D%3D&u2=algNR9fyv%2BQxUE2%2B&width=2560" 
                                     alt="Drone Assembly" 
                                     class="w-full h-32 object-cover">
                            </div>
                            <div class="bg-white/10 backdrop-blur-sm rounded-xl overflow-hidden border border-yellow-500/20">
                                <img src="https://sspark.genspark.ai/cfimages?u1=bDIv%2Bc8NXh5BgFNPmEuRXZve6WbCyR9ztQNrHmoarUdHDbohl1CJbaJIBaErL3YzUJ90cyudux8Gz%2F%2FRQPRFiA%3D%3D&u2=ZLgRj1plrfveqeEW&width=2560" 
                                     alt="DIY Drone Build" 
                                     class="w-full h-32 object-cover">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Curriculum Content -->
        <section class="py-16">
            <div class="container mx-auto px-4">
                <div class="max-w-5xl mx-auto space-y-12">
                    
                    ${generateModuleHTML(1, "Drone Fundamentals & Aeronautical Basics", "blue", [
                      { title: "1.1 Introduction to Drones", items: [
                        "What is a drone?",
                        "Types: Multirotors, Fixed-Wing, VTOL",
                        "Applications in 2025: Delivery, Inspection, Mapping, Surveillance, Research"
                      ]},
                      { title: "1.2 Drone Anatomy", items: [
                        "Frame types & materials",
                        "Brushless motors (KV rating, torque, thrust curves)",
                        "ESCs — Function, PWM signals, signal processing",
                        "Propellers — pitch, diameter, airflow dynamics",
                        "Flight Controller overview",
                        "LiPo battery safety & ratings (C-rating, capacity, voltage)"
                      ]},
                      { title: "1.3 Flight Physics & Aerodynamics", items: [
                        "Thrust, Drag, Lift, Weight",
                        "Stability & control",
                        "How roll, pitch, yaw are generated",
                        "Thrust-to-weight ratio and load balancing",
                        "Motor-propeller efficiency"
                      ]},
                      { title: "1.4 Regulatory Awareness", items: [
                        "Indian drone rules (DGCA basics)",
                        "Safe flying zones",
                        "Handling & safety protocols"
                      ]}
                    ])}

                    ${generateModuleHTML(2, "Hardware Assembly & Electronics Foundation", "green", [
                      { title: "2.1 FLYQ Drone Kit Unboxing", items: [
                        "ESP32-S3 based flight controller",
                        "Motor mounts & frame assembly",
                        "Prop orientation",
                        "Power distribution"
                      ]},
                      { title: "2.2 Electronics & Connections", items: [
                        "Wiring ESCs",
                        "Battery connectors (XT30/XT60)",
                        "Signal & power lines",
                        "Receiver & sensors (IMU, barometer)"
                      ]},
                      { title: "2.3 Sensor Fundamentals", items: [
                        "IMU (Gyro + Accelerometer): how drones stay stable",
                        "Magnetometer & Barometer",
                        "Optical Flow Sensor (if present)",
                        "Altitude sensing techniques",
                        "GPS basics (if present in model)"
                      ]},
                      { title: "2.4 Pre-Flight & Calibration", items: [
                        "ESC calibration",
                        "Gyro & accelerometer calibration",
                        "Propeller direction testing",
                        "Safety lock checks"
                      ]}
                    ])}

                    ${generateModuleHTML(3, "Embedded Programming for Drone Control (ESP32-S3)", "purple", [
                      { title: "3.1 Introduction to Flight Controller Firmware", items: [
                        "What is a flight controller?",
                        "Firmware architecture",
                        "Task scheduling → loop, PID, sensor fusion"
                      ]},
                      { title: "3.2 Programming Ecosystem", items: [
                        "Arduino Framework",
                        "MicroPython for quick testing",
                        "ESP-IDF (professional level)",
                        "Understanding real-time constraints"
                      ]},
                      { title: "3.3 Motor Control Programming", items: [
                        "PWM generation",
                        "Reading IMU values",
                        "Controlling motor speeds via code",
                        "Safety cut-off programming"
                      ]},
                      { title: "3.4 PID Control System", items: [
                        "What is PID?",
                        "Why PID is required for stable flight",
                        "Tuning Pitch/PID/Yaw PID loops",
                        "Real-time adjustments"
                      ]}
                    ])}

                    ${generateModuleHTML(4, "Flight Control Systems & Drone Stability", "orange", [
                      { title: "4.1 Sensor Fusion Techniques", items: [
                        "Kalman Filter (high level)",
                        "Complementary filter",
                        "Combining gyro + accelerometer"
                      ]},
                      { title: "4.2 Flight Modes", items: [
                        "Manual mode",
                        "Stabilize mode",
                        "Altitude hold",
                        "Angle mode",
                        "Autonomous path mode (for advanced)"
                      ]},
                      { title: "4.3 Telemetry & Real-Time Data", items: [
                        "Understanding flight logs",
                        "Reading sensor values",
                        "Debugging unstable flight",
                        "Motor imbalance diagnostics"
                      ]}
                    ])}

                    ${generateModuleHTML(5, "Autonomous Drone Programming", "red", [
                      { title: "5.1 Mission Planning Fundamentals", items: [
                        "Waypoint navigation",
                        "Route optimization",
                        "Handling drift & error correction"
                      ]},
                      { title: "5.2 GPS-based & Non-GPS Autonomous Flight", items: [
                        "Optical-flow based indoor navigation",
                        "Altitude-hold implementation",
                        "Position hold logic"
                      ]},
                      { title: "5.3 Writing Custom Autonomous Code", items: [
                        "Take-off sequence",
                        "Autonomous hover",
                        "Autonomous land",
                        "Return-to-home logic (for compatible models)"
                      ]},
                      { title: "5.4 Payload & Expansion", items: [
                        "Connecting external sensors via I²C/SPI/UART",
                        "Adding camera modules (FPV/vision)",
                        "Wireless communication (WiFi/BLE)"
                      ]}
                    ])}

                    ${generateModuleHTML(6, "Advanced Drone Systems", "cyan", [
                      { title: "6.1 Real-Time Communication", items: [
                        "WiFi control",
                        "BLE-based joystick",
                        "Telemetry via ESP-Now"
                      ]},
                      { title: "6.2 Vision-Based Extensions (Optional Model)", items: [
                        "Line following",
                        "Color tracking",
                        "Object detection basics (via OpenCV on a companion board)"
                      ]},
                      { title: "6.3 Fail-Safe & Redundancy", items: [
                        "Battery fail-safe",
                        "Loss-of-signal handling",
                        "Emergency landing logic",
                        "Motor failure handling"
                      ]}
                    ])}

                    ${generateModuleHTML(7, "Capstone Project Development", "pink", [
                      { title: "Project Options", items: [
                        "Autonomous indoor flight using optical flow",
                        "Gesture-controlled drone",
                        "Object-following drone",
                        "Live FPV streaming drone",
                        "Path-following autonomous flight",
                        "Mapping or delivery demo prototype"
                      ]},
                      { title: "Project Deliverables", items: [
                        "Project planning",
                        "Coding",
                        "Testing",
                        "Real-world flight demo",
                        "Report + presentation"
                      ]}
                    ], [
                      {
                        url: "https://sspark.genspark.ai/cfimages?u1=8k35ersBkkJKTZwXSMu8pgWnSeuk302wgCYeckKUAqjh5MUWqgIsEbzXzbHKlsXSRS6OZqWP8JKDVlVwUw5Lk%2FzIM9du1SXjDgE5Pkf158C5vVwA7Ls5sb2VLbAor%2BnXgjAN1dzSkKCC3Lr4&u2=ugsbqVhm%2Fee5vOZ0&width=2560",
                        alt: "Student Capstone Project Showcase",
                        title: "Senior Design Projects"
                      },
                      {
                        url: "https://sspark.genspark.ai/cfimages?u1=b32EXhh%2FPZvDVB819%2FaSm39mMdZzDJrwvKlN2K5ujG%2BaQLFeDUxeUrKucoGqWi4lh9XTnCsBY4Le8sckMk06sXhLU3XANo0AIoiHJptVK1AjZwokyqU2VxY4RcchPQ9C&u2=Bqjo33ZUvgq5U3WK&width=2560",
                        alt: "High-Speed Racing Drone Project",
                        title: "Racing Drone Build"
                      },
                      {
                        url: "https://sspark.genspark.ai/cfimages?u1=JBdEJXfQcp7DJ9ar7%2FU7FgPm3x4dTHRB1ZiXgePjqCvbYYm2n6gUeLY0axT6nFLWTyo9JJlCNO8HwRNE1s1OhdMlyCWnFWL8QvPEtixk9b7QwdEYEg%3D%3D&u2=n1vCBvy%2FlzFXh2sn&width=2560",
                        alt: "Robotics Education Projects",
                        title: "Land-Air-Sea Robotics"
                      }
                    ])}

                    ${generateModuleHTML(8, "Certification + Industry Guidance", "yellow", [
                      { title: "8.1 Certification Evaluation", items: [
                        "Practical flight assessment",
                        "Firmware coding test",
                        "Safety & regulation understanding"
                      ]},
                      { title: "8.2 Industry Career Roadmap", items: [
                        "Drone R&D",
                        "Robotics tech roles",
                        "Embedded systems career path",
                        "UAV technician & field operations",
                        "Portfolio + resume building"
                      ]},
                      { title: "8.3 Lifetime Community", items: [
                        "Access to updates",
                        "Support and networking",
                        "Project guidance post-course"
                      ]}
                    ])}

                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-16 bg-gradient-to-r from-blue-900 to-black text-white">
            <div class="container mx-auto px-4">
                <div class="max-w-3xl mx-auto text-center">
                    <h2 class="text-3xl md:text-4xl font-black mb-4">
                        Ready to Start Your Drone Engineering Journey?
                    </h2>
                    <p class="text-xl text-gray-300 mb-8">
                        Join the next batch and master drone hardware + software
                    </p>
                    <div class="flex flex-wrap gap-4 justify-center">
                        <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20Drone%20Engineering%20Course.%20Please%20share%20the%20curriculum%20and%20enrollment%20details." 
                           target="_blank"
                           class="bg-yellow-500 hover:bg-yellow-600 text-black font-black py-4 px-8 rounded-full text-lg transition-all transform hover:scale-105 inline-flex items-center">
                            <i class="fas fa-rocket mr-2"></i>
                            Enroll Now via WhatsApp
                        </a>
                        <a href="/drone-course" 
                           class="bg-white/10 hover:bg-white/20 border-2 border-white/30 text-white font-bold py-4 px-8 rounded-full text-lg transition-all inline-flex items-center">
                            <i class="fas fa-arrow-left mr-2"></i>
                            Back to Course Overview
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-black text-white py-8 border-t border-white/10">
            <div class="container mx-auto px-4 text-center">
                <p class="text-gray-400">&copy; 2025 PassionBots. All rights reserved.</p>
                <div class="mt-4">
                    <a href="/" class="text-gray-400 hover:text-yellow-500 mx-2">Home</a>
                    <a href="/drone-course" class="text-gray-400 hover:text-yellow-500 mx-2">Course Overview</a>
                    <a href="https://flyqdrone.in" target="_blank" class="text-gray-400 hover:text-yellow-500 mx-2">FLYQ Drones</a>
                </div>
            </div>
        </footer>
        
        <script>
          // Mobile menu toggle for curriculum page
          document.getElementById('mobile-menu-btn-curriculum').addEventListener('click', function() {
            const menu = document.getElementById('mobile-menu-curriculum');
            const icon = this.querySelector('i');
            menu.classList.toggle('hidden');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
          });
        </script>
    </body>
    </html>
  `)
})

// ROS 2 Micro Degree Course Overview Page
app.get('/ros2-course', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ROS 2 Micro Degree | PassionBots – Starting 10th January 2026</title>
        <meta name="description" content="Master ROS 2 (Robot Operating System) with hands-on projects. Learn SLAM, navigation, simulation, and robotics fundamentals. Industry-ready certification program.">
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
        <style>
            body { font-family: 'Inter', sans-serif; }
            .gradient-bg {
                background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
            }
            .gradient-robotics {
                background: linear-gradient(135deg, #e94560 0%, #533483 100%);
            }
            @keyframes float {
                0%, 100% { transform: translateY(0px); }
                50% { transform: translateY(-20px); }
            }
            .float-animation { animation: float 3s ease-in-out infinite; }
        </style>
    </head>
    <body class="bg-gray-50">
        <!-- Global Navigation -->
        <nav class="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-orange-500/20">
            <div class="container mx-auto px-4">
                <div class="flex items-center justify-between h-20">
                    <a href="/" class="text-2xl font-black text-white">Passion<span class="text-orange-500">Bots</span></a>
                    <div class="hidden md:flex items-center space-x-8">
                        <a href="/" class="text-white hover:text-orange-500 transition-colors font-semibold">IoT & Robotics</a>
                        <a href="/gallery" class="text-white hover:text-orange-500 transition-colors font-semibold">
                            <i class="fas fa-images mr-1"></i>Gallery
                        </a>
                        <a href="/drone-course" class="text-white hover:text-orange-500 transition-colors font-semibold">Drone Course</a>
                        <a href="/ros2-course" class="text-orange-500 font-semibold">ROS 2 Micro Degree</a>
                        <a href="https://flyqdrone.in" target="_blank" class="text-white hover:text-orange-500 transition-colors font-semibold">FLYQ Drones</a>
                    </div>
                    <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20ROS%202%20Nano%20Degree%20starting%2010th%20January%202026.%20Please%20share%20the%20curriculum%20and%20enrollment%20details!" 
                       target="_blank"
                       class="bg-orange-500 hover:bg-orange-400 text-white font-black px-6 py-3 rounded-full transition-all">
                        <i class="fab fa-whatsapp mr-2"></i>Enroll Now
                    </a>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="gradient-bg pt-32 pb-20">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto text-center">
                    <div class="inline-block bg-orange-500/20 border-2 border-orange-500 rounded-full px-6 py-2 mb-6">
                        <span class="text-orange-500 font-black text-sm">STARTS 10TH JANUARY 2026 • INDUSTRY-READY PROGRAM</span>
                    </div>
                    <h1 class="text-5xl md:text-7xl font-black text-white mb-6">
                        ROS 2 <span class="text-orange-500">Nano Degree</span>
                    </h1>
                    <p class="text-xl md:text-2xl text-gray-300 mb-4">
                        Master Robot Operating System 2 from Fundamentals to Industry Applications
                    </p>
                    <p class="text-lg text-gray-400 mb-8 max-w-3xl mx-auto">
                        Comprehensive hands-on program covering ROS 2, Linux, SLAM, Navigation, Gazebo Simulation, and real-world robotics projects
                    </p>
                    
                    <!-- Key Features -->
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                        <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-orange-500/30 hover:border-orange-500 transition-all">
                            <i class="fas fa-robot text-4xl text-orange-500 mb-3"></i>
                            <div class="text-2xl font-black text-white">11+ Modules</div>
                            <div class="text-sm text-gray-300">Comprehensive Curriculum</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-orange-500/30 hover:border-orange-500 transition-all">
                            <i class="fas fa-project-diagram text-4xl text-orange-500 mb-3"></i>
                            <div class="text-2xl font-black text-white">10+ Projects</div>
                            <div class="text-sm text-gray-300">Hands-on Learning</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-orange-500/30 hover:border-orange-500 transition-all">
                            <i class="fas fa-certificate text-4xl text-orange-500 mb-3"></i>
                            <div class="text-2xl font-black text-white">Industry Cert</div>
                            <div class="text-sm text-gray-300">PassionBots Certified</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-orange-500/30 hover:border-orange-500 transition-all">
                            <i class="fas fa-users text-4xl text-orange-500 mb-3"></i>
                            <div class="text-2xl font-black text-white">Expert Mentors</div>
                            <div class="text-sm text-gray-300">Industry Professionals</div>
                        </div>
                    </div>

                    <!-- Robot Images Showcase -->
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
                        <div class="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all">
                            <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80" alt="TurtleBot ROS 2 Robot" class="w-full h-64 object-cover" />
                            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                                <p class="text-white font-bold">TurtleBot Simulation</p>
                            </div>
                        </div>
                        <div class="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all">
                            <img src="https://images.unsplash.com/photo-1563207153-f403bf289096?w=600&q=80" alt="Robot Navigation SLAM" class="w-full h-64 object-cover" />
                            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                                <p class="text-white font-bold">SLAM & Navigation</p>
                            </div>
                        </div>
                        <div class="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all">
                            <img src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&q=80" alt="Autonomous Mobile Robot" class="w-full h-64 object-cover" />
                            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                                <p class="text-white font-bold">Autonomous Robots</p>
                            </div>
                        </div>
                    </div>

                    <div class="mt-12">
                        <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20ROS%202%20Nano%20Degree%20starting%2010th%20January%202026.%20Please%20share%20the%20curriculum,%20projects,%20and%20enrollment%20details!" 
                           target="_blank"
                           class="inline-flex items-center bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-black px-12 py-5 rounded-full text-xl transition-all transform hover:scale-105 shadow-2xl">
                            <i class="fab fa-whatsapp mr-3 text-2xl"></i>
                            Enroll Now - Batch Starting 10th Jan 2026
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- What You'll Learn -->
        <section class="py-20 bg-white">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <h2 class="text-4xl md:text-5xl font-black text-center mb-12">
                        What You'll <span class="text-orange-600">Master</span>
                    </h2>
                    
                    <div class="grid md:grid-cols-3 gap-8">
                        <div class="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 border-2 border-orange-200 hover:shadow-2xl transition-all">
                            <div class="bg-orange-500 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                                <i class="fas fa-cogs text-3xl text-white"></i>
                            </div>
                            <h3 class="text-2xl font-black mb-3 text-gray-800">ROS 2 Fundamentals</h3>
                            <p class="text-sm text-gray-600 mb-3">Build a strong foundation in Robot Operating System 2</p>
                            <ul class="space-y-2 text-gray-700">
                                <li><i class="fas fa-check-circle text-orange-600 mr-2"></i>Nodes, Topics, Services, Actions</li>
                                <li><i class="fas fa-check-circle text-orange-600 mr-2"></i>Publisher/Subscriber Pattern</li>
                                <li><i class="fas fa-check-circle text-orange-600 mr-2"></i>Launch Files & Package Management</li>
                                <li><i class="fas fa-check-circle text-orange-600 mr-2"></i>ROS 2 Tools & CLI</li>
                                <li><i class="fas fa-check-circle text-orange-600 mr-2"></i>DDS Middleware & Communication</li>
                            </ul>
                        </div>

                        <div class="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-8 border-2 border-red-200 hover:shadow-2xl transition-all">
                            <div class="bg-red-500 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                                <i class="fas fa-map-marked-alt text-3xl text-white"></i>
                            </div>
                            <h3 class="text-2xl font-black mb-3 text-gray-800">SLAM & Navigation</h3>
                            <p class="text-sm text-gray-600 mb-3">Master autonomous navigation and mapping techniques</p>
                            <ul class="space-y-2 text-gray-700">
                                <li><i class="fas fa-check-circle text-red-600 mr-2"></i>Cartographer SLAM</li>
                                <li><i class="fas fa-check-circle text-red-600 mr-2"></i>Nav2 Stack Implementation</li>
                                <li><i class="fas fa-check-circle text-red-600 mr-2"></i>Autonomous Mobile Robots (AMR)</li>
                                <li><i class="fas fa-check-circle text-red-600 mr-2"></i>Path Planning & Obstacle Avoidance</li>
                                <li><i class="fas fa-check-circle text-red-600 mr-2"></i>Localization & Costmaps</li>
                            </ul>
                        </div>

                        <div class="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border-2 border-purple-200 hover:shadow-2xl transition-all">
                            <div class="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                                <i class="fas fa-cube text-3xl text-white"></i>
                            </div>
                            <h3 class="text-2xl font-black mb-3 text-gray-800">Simulation & URDF</h3>
                            <p class="text-sm text-gray-600 mb-3">Simulate and visualize robots in virtual environments</p>
                            <ul class="space-y-2 text-gray-700">
                                <li><i class="fas fa-check-circle text-purple-600 mr-2"></i>Gazebo Simulation</li>
                                <li><i class="fas fa-check-circle text-purple-600 mr-2"></i>RViz Visualization</li>
                                <li><i class="fas fa-check-circle text-purple-600 mr-2"></i>URDF Robot Modeling</li>
                                <li><i class="fas fa-check-circle text-purple-600 mr-2"></i>Sensor Plugins & Integration</li>
                                <li><i class="fas fa-check-circle text-purple-600 mr-2"></i>Xacro & Custom Worlds</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Full Curriculum Overview -->
        <section class="py-20 bg-gray-50">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <h2 class="text-4xl md:text-5xl font-black text-center mb-12">
                        Complete <span class="text-orange-600">Curriculum</span>
                    </h2>
                    
                    <div class="bg-white rounded-2xl shadow-xl p-8 mb-8">
                        <div class="grid md:grid-cols-3 gap-6">
                            <div class="text-center">
                                <div class="text-4xl font-black text-orange-600 mb-2">11</div>
                                <div class="text-gray-600 font-semibold">Core Modules</div>
                            </div>
                            <div class="text-center">
                                <div class="text-4xl font-black text-orange-600 mb-2">100+</div>
                                <div class="text-gray-600 font-semibold">Learning Hours</div>
                            </div>
                            <div class="text-center">
                                <div class="text-4xl font-black text-orange-600 mb-2">10+</div>
                                <div class="text-gray-600 font-semibold">Real Projects</div>
                            </div>
                        </div>
                    </div>

                    <div class="grid md:grid-cols-2 gap-6">
                        <div class="bg-white rounded-xl p-6 border-l-4 border-orange-500 hover:shadow-lg transition-all">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-1 text-orange-600 mr-2"></i>ROS 2 & Linux Environment Setup</h3>
                            <p class="text-gray-600">Installation, distributions, programming languages, VS Code setup</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 border-l-4 border-red-500 hover:shadow-lg transition-all">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-2 text-red-600 mr-2"></i>Linux and Ubuntu Fundamentals</h3>
                            <p class="text-gray-600">Terminal basics, Ubuntu installation, command-line mastery</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 border-l-4 border-purple-500">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-3 text-purple-500 mr-2"></i>Core Concepts of ROS 2</h3>
                            <p class="text-gray-600">Architecture, middleware (DDS), nodes, topics, services, actions</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 border-l-4 border-yellow-500">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-4 text-orange-500 mr-2"></i>ROS 2 Foundation</h3>
                            <p class="text-gray-600">Build systems, packages, publisher/subscriber, launch files, TurtleSim</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 border-l-4 border-red-500">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-5 text-red-500 mr-2"></i>Simulation (Gazebo & RViz)</h3>
                            <p class="text-gray-600">TurtleSim projects, Gazebo worlds, RViz visualization, TurtleBot</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 border-l-4 border-indigo-500">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-6 text-indigo-500 mr-2"></i>TortoiseBot Packages</h3>
                            <p class="text-gray-600">Differential drive, odometry, lidar, camera plugins, state publishers</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 border-l-4 border-pink-500">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-7 text-pink-500 mr-2"></i>Manipulation & Navigation</h3>
                            <p class="text-gray-600">SLAM (Cartographer), Nav2 stack, AMR, costmaps, URDFs</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 border-l-4 border-cyan-500">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-8 text-cyan-500 mr-2"></i>Implementing Plugins with URDF</h3>
                            <p class="text-gray-600">Gazebo plugins, differential drive, lidar, camera, Xacro files</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 border-l-4 border-orange-500">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-9 text-orange-500 mr-2"></i>SLAM, Navigation & Autonomous Control</h3>
                            <p class="text-gray-600">Custom Gazebo worlds, full SLAM and navigation implementation</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 border-l-4 border-teal-500">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-trophy text-teal-500 mr-2"></i>Capstone / Industrial Projects</h3>
                            <p class="text-gray-600">Warehouse Inventory Robot, Mail/Item Delivery Bot</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 border-l-4 border-gray-500">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-plus text-gray-500 mr-2"></i>EXTRAS: OpenCV Integration</h3>
                            <p class="text-gray-600">Image processing, camera subscribers, computer vision</p>
                        </div>
                    </div>

                    <div class="text-center mt-12">
                        <a href="/ros2-curriculum" class="inline-flex items-center bg-yellow-500 hover:bg-yellow-400 text-black font-black px-8 py-4 rounded-full text-lg transition-all transform hover:scale-105">
                            <i class="fas fa-book-open mr-3"></i>
                            View Full Detailed Curriculum
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Projects You'll Build -->
        <section id="projects" class="py-20 bg-white">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto">
                    <h2 class="text-4xl md:text-5xl font-black text-center mb-4">
                        Real-World <span class="text-orange-600">Projects</span>
                    </h2>
                    <p class="text-xl text-gray-600 text-center mb-12">Build industry-relevant robotics applications with hands-on experience</p>
                    
                    <div class="grid md:grid-cols-3 gap-8">
                        <div class="bg-white rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all border-2 border-orange-200">
                            <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80" alt="Warehouse Robot" class="w-full h-48 object-cover" />
                            <div class="p-8">
                                <div class="bg-orange-500 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                                    <i class="fas fa-warehouse text-2xl text-white"></i>
                                </div>
                                <h3 class="text-2xl font-black mb-3 text-gray-800">Warehouse Inventory Robot</h3>
                                <p class="text-gray-600 mb-4">Design and deploy an autonomous warehouse robot that navigates shelves, tracks inventory, and reports stock levels in real-time using SLAM and computer vision.</p>
                                <div class="space-y-2 text-sm text-gray-700 mb-4">
                                    <div><i class="fas fa-check text-orange-500 mr-2"></i>Nav2 autonomous navigation</div>
                                    <div><i class="fas fa-check text-orange-500 mr-2"></i>Cartographer SLAM mapping</div>
                                    <div><i class="fas fa-check text-orange-500 mr-2"></i>OpenCV item detection</div>
                                    <div><i class="fas fa-check text-orange-500 mr-2"></i>Inventory database integration</div>
                                </div>
                                <div class="flex flex-wrap gap-2">
                                    <span class="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">Nav2</span>
                                    <span class="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">SLAM</span>
                                    <span class="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">Computer Vision</span>
                                </div>
                            </div>
                        </div>

                        <div class="bg-white rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all border-2 border-red-200">
                            <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&q=80" alt="Delivery Robot" class="w-full h-48 object-cover" />
                            <div class="p-8">
                                <div class="bg-red-500 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                                    <i class="fas fa-truck text-2xl text-white"></i>
                                </div>
                                <h3 class="text-2xl font-black mb-3 text-gray-800">Mail/Item Delivery Bot</h3>
                                <p class="text-gray-600 mb-4">Build an intelligent delivery robot that autonomously navigates indoor/outdoor environments, avoids obstacles, and delivers items to designated locations.</p>
                                <div class="space-y-2 text-sm text-gray-700 mb-4">
                                    <div><i class="fas fa-check text-red-500 mr-2"></i>Multi-point path planning</div>
                                    <div><i class="fas fa-check text-red-500 mr-2"></i>Dynamic obstacle avoidance</div>
                                    <div><i class="fas fa-check text-red-500 mr-2"></i>GPS & AMCL localization</div>
                                    <div><i class="fas fa-check text-red-500 mr-2"></i>Delivery confirmation system</div>
                                </div>
                                <div class="flex flex-wrap gap-2">
                                    <span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">Path Planning</span>
                                    <span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">Localization</span>
                                    <span class="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs font-semibold">Nav2</span>
                                </div>
                            </div>
                        </div>

                        <div class="bg-white rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all border-2 border-purple-200">
                            <img src="https://images.unsplash.com/photo-1563207153-f403bf289096?w=600&q=80" alt="TurtleBot Simulation" class="w-full h-48 object-cover" />
                            <div class="p-8">
                                <div class="bg-purple-500 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                                    <i class="fas fa-robot text-2xl text-white"></i>
                                </div>
                                <h3 class="text-2xl font-black mb-3 text-gray-800">Custom TurtleBot Projects</h3>
                                <p class="text-gray-600 mb-4">Create your own TurtleBot variants with custom sensors, behaviors, and applications in Gazebo simulation before deploying to real hardware.</p>
                                <div class="space-y-2 text-sm text-gray-700 mb-4">
                                    <div><i class="fas fa-check text-purple-500 mr-2"></i>Custom URDF robot design</div>
                                    <div><i class="fas fa-check text-purple-500 mr-2"></i>Lidar & camera integration</div>
                                    <div><i class="fas fa-check text-purple-500 mr-2"></i>Gazebo world creation</div>
                                    <div><i class="fas fa-check text-purple-500 mr-2"></i>RViz visualization setup</div>
                                </div>
                                <div class="flex flex-wrap gap-2">
                                    <span class="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">Gazebo</span>
                                    <span class="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">URDF</span>
                                    <span class="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">Sensors</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- FAQ Section -->
        <section id="faq" class="py-20 bg-gray-50">
            <div class="container mx-auto px-4">
                <div class="max-w-4xl mx-auto">
                    <h2 class="text-4xl md:text-5xl font-black text-center mb-12">
                        Frequently Asked <span class="text-orange-600">Questions</span>
                    </h2>
                    
                    <div class="space-y-6">
                        <div class="bg-white rounded-xl p-6 shadow-md">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-question-circle text-orange-500 mr-2"></i>What are the prerequisites?</h3>
                            <p class="text-gray-600">Basic programming knowledge (Python preferred). No prior ROS experience required. We cover Linux fundamentals in the course.</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 shadow-md">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-question-circle text-orange-500 mr-2"></i>What software do I need?</h3>
                            <p class="text-gray-600">Ubuntu 22.04 (or VM), ROS 2 Humble, Gazebo, RViz, VS Code. We provide complete installation guides.</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 shadow-md">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-question-circle text-orange-500 mr-2"></i>Do I get a certificate?</h3>
                            <p class="text-gray-600">Yes! PassionBots Industry Certificate upon successful completion of all modules and projects.</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 shadow-md">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-question-circle text-orange-500 mr-2"></i>What's the course duration?</h3>
                            <p class="text-gray-600">Self-paced with 100+ hours of content. Recommended completion in 3-4 months with consistent effort.</p>
                        </div>

                        <div class="bg-white rounded-xl p-6 shadow-md">
                            <h3 class="text-xl font-black mb-3"><i class="fas fa-question-circle text-orange-500 mr-2"></i>Will I work with real robots?</h3>
                            <p class="text-gray-600">You'll work extensively with Gazebo simulation. Physical robot hardware is optional but our curriculum prepares you for real robot deployment.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Call to Action -->
        <section class="py-20 gradient-bg">
            <div class="container mx-auto px-4">
                <div class="max-w-4xl mx-auto text-center">
                    <h2 class="text-4xl md:text-5xl font-black text-white mb-6">
                        Ready to Master <span class="text-orange-500">ROS 2</span>?
                    </h2>
                    <p class="text-xl text-gray-300 mb-8">
                        Join the Nano Degree program starting 10th January 2026
                    </p>
                    <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20ROS%202%20Nano%20Degree%20starting%2010th%20January%202026.%20Please%20share%20enrollment%20details,%20pricing,%20and%20the%20complete%20curriculum!" 
                       target="_blank"
                       class="inline-flex items-center bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-black px-12 py-5 rounded-full text-xl transition-all transform hover:scale-105 shadow-2xl">
                        <i class="fab fa-whatsapp mr-3 text-2xl"></i>
                        Enroll via WhatsApp - Limited Seats
                    </a>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-black text-white py-12">
            <div class="container mx-auto px-4">
                <div class="max-w-6xl mx-auto text-center">
                    <h3 class="text-3xl font-black mb-6">Passion<span class="text-yellow-500">Bots</span></h3>
                    <div class="flex flex-wrap justify-center gap-6 mb-8">
                        <a href="tel:+919137361474" class="text-gray-400 hover:text-yellow-500 transition-colors">
                            <i class="fas fa-phone mr-2"></i>+91 91373 61474
                        </a>
                        <a href="mailto:info@passionbots.in" class="text-gray-400 hover:text-yellow-500 transition-colors">
                            <i class="fas fa-envelope mr-2"></i>info@passionbots.in
                        </a>
                        <a href="https://www.passionbots.in" target="_blank" class="text-gray-400 hover:text-yellow-500 transition-colors">
                            <i class="fas fa-globe mr-2"></i>www.passionbots.in
                        </a>
                    </div>
                    <div class="border-t border-gray-800 pt-6">
                        <p class="text-gray-400">&copy; 2026 PassionBots. All rights reserved. | <span class="text-orange-500 font-bold">Building Future Robotics Engineers</span></p>
                    </div>
                </div>
            </div>
        </footer>
    </body>
    </html>
  `)
})

// Helper function for ROS 2 module generation
function generateROS2ModuleHTML(num: number, title: string, color: string, sections: Array<{title: string, items: string[]}>) {
  const sectionHTML = sections.map(section => `
    <div class="mb-6">
      <h4 class="text-lg font-black text-gray-800 mb-3 flex items-center">
        <i class="fas fa-angle-right text-${color}-600 mr-2"></i>${section.title}
      </h4>
      <ul class="space-y-2">
        ${section.items.map(item => `
          <li class="flex items-start text-gray-700">
            <i class="fas fa-check-circle text-${color}-500 mt-1 mr-3 flex-shrink-0"></i>
            <span>${item}</span>
          </li>
        `).join('')}
      </ul>
    </div>
  `).join('');

  return `
    <div class="bg-white rounded-2xl shadow-xl overflow-hidden border-l-8 border-${color}-500 hover:shadow-2xl transition-all">
      <div class="bg-gradient-to-r from-${color}-500 to-${color}-600 p-6">
        <div class="flex items-center justify-between">
          <div>
            <div class="text-white/80 font-black text-sm mb-1">MODULE ${num}</div>
            <h3 class="text-2xl md:text-3xl font-black text-white">${title}</h3>
          </div>
          <div class="bg-white/20 rounded-full w-16 h-16 flex items-center justify-center">
            <span class="text-3xl font-black text-white">${num}</span>
          </div>
        </div>
      </div>
      <div class="p-8">
        ${sectionHTML}
      </div>
    </div>
  `;
}

// ROS 2 Curriculum Page
app.get('/ros2-curriculum', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ROS 2 Micro Degree - Complete Curriculum | 11 Modules | PassionBots</title>
        <meta name="description" content="Comprehensive ROS 2 curriculum covering 11 modules: Linux, ROS 2 fundamentals, SLAM, navigation, Gazebo simulation, URDF, and capstone projects.">
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
        <style>
            body { font-family: 'Inter', sans-serif; }
        </style>
    </head>
    <body class="bg-gray-50">
        <!-- Navigation -->
        <nav class="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-yellow-500/20">
            <div class="container mx-auto px-4">
                <div class="flex items-center justify-between h-20">
                    <a href="/" class="text-2xl font-black text-white">Passion<span class="text-yellow-500">Bots</span></a>
                    <div class="hidden md:flex items-center space-x-6">
                        <a href="/ros2-course" class="text-white hover:text-yellow-500">Overview</a>
                        <a href="/ros2-curriculum" class="text-yellow-500">Curriculum</a>
                        <a href="/" class="text-white hover:text-yellow-500">Home</a>
                    </div>
                    <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20ROS%202%20Nano%20Degree%20starting%2010th%20January%202026.%20Please%20share%20the%20complete%20curriculum!" 
                       target="_blank"
                       class="bg-yellow-500 hover:bg-yellow-400 text-black font-black px-6 py-3 rounded-full">
                        <i class="fab fa-whatsapp mr-2"></i>Enroll Now
                    </a>
                </div>
            </div>
        </nav>

        <!-- Hero -->
        <section class="pt-32 pb-16 bg-gradient-to-b from-gray-900 to-gray-800 text-white">
            <div class="container mx-auto px-4">
                <div class="max-w-4xl mx-auto text-center">
                    <div class="inline-block bg-yellow-500/20 border-2 border-yellow-500 rounded-full px-6 py-2 mb-6">
                        <span class="text-yellow-500 font-black">11 MODULES • 100+ HOURS • INDUSTRY PROJECTS</span>
                    </div>
                    <h1 class="text-5xl md:text-6xl font-black mb-6">
                        Complete <span class="text-yellow-500">ROS 2</span> Curriculum
                    </h1>
                    <p class="text-xl text-gray-300">
                        From fundamentals to advanced robotics applications
                    </p>
                </div>
            </div>
        </section>

        <!-- Modules -->
        <section class="py-20">
            <div class="container mx-auto px-4">
                <div class="max-w-5xl mx-auto space-y-12">
                    
                    ${generateROS2ModuleHTML(1, "ROS 2 & Linux Environment Setup", "blue", [
                      {title: "ROS 2 Installation", items: ["ROS 2 distributions (Humble, Foxy)", "System requirements", "Installation on Ubuntu 22.04", "Environment configuration"]},
                      {title: "Development Tools", items: ["VS Code setup", "Python and C++ for ROS 2", "Build tools installation", "Workspace configuration"]}
                    ])}

                    ${generateROS2ModuleHTML(2, "Linux and Ubuntu Fundamentals", "green", [
                      {title: "Linux Basics", items: ["Ubuntu installation and setup", "Terminal and command-line interface", "File system navigation", "Package management with apt"]},
                      {title: "Essential Commands", items: ["File operations (ls, cd, mkdir, rm)", "Text editors (nano, vim)", "Permissions and user management", "Process management"]}
                    ])}

                    ${generateROS2ModuleHTML(3, "Core Concepts of ROS 2", "purple", [
                      {title: "ROS 2 Architecture", items: ["What is ROS 2?", "DDS middleware", "ROS 1 vs ROS 2 comparison", "Client libraries (rclpy, rclcpp)"]},
                      {title: "Communication Patterns", items: ["Nodes and node graph", "Publisher and subscriber", "Services", "Actions", "ROS Industrial concepts"]}
                    ])}

                    ${generateROS2ModuleHTML(4, "ROS 2 Foundation", "yellow", [
                      {title: "Build Systems", items: ["Ament and Colcon", "CMake basics", "Package creation", "Dependency management"]},
                      {title: "Core Implementation", items: ["Publisher/Subscriber nodes", "Launch files", "TurtleSim tutorials", "Services and Actions", "Parameters and configuration"]}
                    ])}

                    ${generateROS2ModuleHTML(5, "Simulation (Gazebo & RViz)", "red", [
                      {title: "TurtleSim Projects", items: ["TurtleSim movement control", "Linear and angular motion", "Square movement patterns", "Custom TurtleBot behaviors"]},
                      {title: "Gazebo & RViz", items: ["Gazebo introduction", "RViz visualization", "Custom TurtleBot projects", "Sensor simulation"]}
                    ])}

                    ${generateROS2ModuleHTML(6, "Exploration of TortoiseBot Packages", "indigo", [
                      {title: "TortoiseBot Components", items: ["Differential drive system", "Odometry calculation", "Lidar integration", "Camera plugins"]},
                      {title: "State Publishers", items: ["Robot state publisher", "Joint state publisher", "Transform (TF) system", "URDF basics"]}
                    ])}

                    ${generateROS2ModuleHTML(7, "Manipulation & Navigation", "pink", [
                      {title: "SLAM Implementation", items: ["Cartographer SLAM", "Map building", "Localization techniques", "SLAM parameter tuning"]},
                      {title: "Navigation Stack", items: ["Nav2 stack introduction", "Autonomous Mobile Robots (AMR)", "Costmaps configuration", "URDF creation and debugging"]}
                    ])}

                    ${generateROS2ModuleHTML(8, "Implementing Plugins with URDF", "cyan", [
                      {title: "Gazebo Plugins", items: ["Differential drive plugin", "Lidar plugin", "Camera plugin", "Custom sensor plugins"]},
                      {title: "URDF & Xacro", items: ["URDF file structure", "Xacro macros", "Robot modeling", "Link and joint definitions"]}
                    ])}

                    ${generateROS2ModuleHTML(9, "SLAM, Navigation & Autonomous Control", "orange", [
                      {title: "Custom World Creation", items: ["Gazebo world design", "Environment modeling", "Object placement", "Lighting and physics"]},
                      {title: "Full Implementation", items: ["Complete SLAM workflow", "Navigation implementation", "Autonomous control", "Path planning and execution"]}
                    ])}

                    ${generateROS2ModuleHTML(10, "Capstone / Industrial Projects", "teal", [
                      {title: "Major Project 1: Warehouse Inventory Robot", items: ["Autonomous navigation in warehouse", "Item detection and tracking", "Inventory management system", "SLAM and Nav2 integration"]},
                      {title: "Major Project 2: Mail/Item Delivery Bot", items: ["Delivery route planning", "Obstacle avoidance", "Destination localization", "Real-world deployment strategies"]}
                    ])}

                    ${generateROS2ModuleHTML(11, "EXTRAS: OpenCV Integration", "gray", [
                      {title: "Computer Vision", items: ["OpenCV with ROS 2", "Image processing basics", "Camera subscribers", "Object detection"]},
                      {title: "Advanced Topics", items: ["Image filtering", "Edge detection", "Feature matching", "Integration with navigation"]}
                    ])}

                </div>
            </div>
        </section>

        <!-- CTA -->
        <section class="py-20 bg-gray-900 text-white">
            <div class="container mx-auto px-4">
                <div class="max-w-4xl mx-auto text-center">
                    <h2 class="text-4xl font-black mb-6">Ready to Start Your ROS 2 Journey?</h2>
                    <p class="text-xl text-gray-300 mb-8">Enroll now for the batch starting 10th January 2026</p>
                    <a href="https://wa.me/919137361474?text=Hi!%20I'm%20interested%20in%20the%20ROS%202%20Nano%20Degree%20starting%2010th%20January%202026.%20Please%20share%20enrollment%20details%20and%20pricing!" 
                       target="_blank"
                       class="inline-flex items-center bg-yellow-500 hover:bg-yellow-400 text-black font-black px-12 py-5 rounded-full text-xl">
                        <i class="fab fa-whatsapp mr-3 text-2xl"></i>
                        Enroll via WhatsApp
                    </a>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-black text-white py-12">
            <div class="container mx-auto px-4 text-center">
                <p class="text-gray-400">&copy; 2026 PassionBots. All rights reserved.</p>
            </div>
        </footer>
    </body>
    </html>
  `)
})

// Gallery Page - Our Journey
app.get('/gallery', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Our Journey - PassionBots Gallery</title>
        <meta name="description" content="Explore PassionBots journey through events, workshops, projects, and achievements. Visual timeline of our robotics and IoT community.">
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
        <style>
            body { font-family: 'Inter', sans-serif; }
            
            .gallery-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                gap: 1.5rem;
                padding: 2rem 0;
            }
            
            .gallery-item {
                position: relative;
                overflow: hidden;
                border-radius: 1rem;
                cursor: pointer;
                transition: transform 0.3s ease, box-shadow 0.3s ease;
            }
            
            .gallery-item:hover {
                transform: translateY(-8px);
                box-shadow: 0 20px 40px rgba(0,0,0,0.2);
            }
            
            .gallery-item img {
                width: 100%;
                height: 300px;
                object-fit: cover;
                transition: transform 0.3s ease;
            }
            
            .gallery-item:hover img {
                transform: scale(1.1);
            }
            
            .gallery-overlay {
                position: absolute;
                bottom: 0;
                left: 0;
                right: 0;
                background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
                padding: 2rem 1.5rem 1.5rem;
                transform: translateY(100%);
                transition: transform 0.3s ease;
            }
            
            .gallery-item:hover .gallery-overlay {
                transform: translateY(0);
            }
            
            .lightbox {
                display: none;
                position: fixed;
                inset: 0;
                background: rgba(0,0,0,0.95);
                z-index: 9999;
                align-items: center;
                justify-content: center;
                padding: 2rem;
            }
            
            .lightbox.active {
                display: flex;
            }
            
            .lightbox img {
                max-width: 90%;
                max-height: 90vh;
                object-fit: contain;
                border-radius: 0.5rem;
            }
            
            .filter-btn.active {
                background: #FFD700 !important;
                color: #000 !important;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            
            .fade-in {
                animation: fadeIn 0.5s ease-out forwards;
            }
        </style>
    </head>
    <body class="bg-gray-50">
        <!-- Navigation -->
        <nav class="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b border-yellow-500/20">
            <div class="container mx-auto px-4">
                <div class="flex items-center justify-between h-20">
                    <a href="/" class="text-2xl font-black text-white">Passion<span class="text-yellow-500">Bots</span></a>
                    <div class="hidden md:flex items-center space-x-8">
                        <a href="/" class="text-white hover:text-yellow-500 transition-colors font-semibold">Home</a>
                        <a href="/gallery" class="text-yellow-500 font-semibold">Gallery</a>
                        <a href="/drone-course" class="text-white hover:text-yellow-500 transition-colors font-semibold">Courses</a>
                    </div>
                    <a href="/" class="bg-yellow-500 hover:bg-yellow-400 text-black font-black px-6 py-3 rounded-full transition-all">
                        <i class="fas fa-home mr-2"></i>Home
                    </a>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="pt-32 pb-16 bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">
            <div class="container mx-auto px-4">
                <div class="max-w-4xl mx-auto text-center">
                    <div class="inline-block bg-yellow-500/20 border-2 border-yellow-500 rounded-full px-6 py-2 mb-6">
                        <span class="text-yellow-500 font-black">📸 OUR JOURNEY</span>
                    </div>
                    <h1 class="text-5xl md:text-7xl font-black mb-6">
                        Passion<span class="text-yellow-500">Bots</span> Gallery
                    </h1>
                    <p class="text-xl text-gray-300 mb-4">
                        Explore our journey through workshops, events, projects, and achievements
                    </p>
                    <p class="text-gray-400">
                        From hands-on training sessions to industry collaborations - witness how we're building future engineers
                    </p>
                </div>
            </div>
        </section>

        <!-- Category Filters -->
        <section class="bg-white border-b sticky top-20 z-40 shadow-lg">
            <div class="container mx-auto px-4 py-4">
                <div class="flex flex-wrap justify-center gap-3">
                    <button onclick="filterGallery('all')" class="filter-btn active px-6 py-3 rounded-full font-bold transition-all bg-yellow-500 text-black">
                        <i class="fas fa-th mr-2"></i>All
                    </button>
                    <button onclick="filterGallery('workshops')" class="filter-btn px-6 py-3 rounded-full font-bold transition-all bg-gray-200 text-gray-800 hover:bg-gray-300">
                        <i class="fas fa-chalkboard-teacher mr-2"></i>Workshops
                    </button>
                    <button onclick="filterGallery('events')" class="filter-btn px-6 py-3 rounded-full font-bold transition-all bg-gray-200 text-gray-800 hover:bg-gray-300">
                        <i class="fas fa-calendar-alt mr-2"></i>Events
                    </button>
                    <button onclick="filterGallery('projects')" class="filter-btn px-6 py-3 rounded-full font-bold transition-all bg-gray-200 text-gray-800 hover:bg-gray-300">
                        <i class="fas fa-project-diagram mr-2"></i>Projects
                    </button>
                    <button onclick="filterGallery('team')" class="filter-btn px-6 py-3 rounded-full font-bold transition-all bg-gray-200 text-gray-800 hover:bg-gray-300">
                        <i class="fas fa-users mr-2"></i>Team
                    </button>
                    <button onclick="filterGallery('awards')" class="filter-btn px-6 py-3 rounded-full font-bold transition-all bg-gray-200 text-gray-800 hover:bg-gray-300">
                        <i class="fas fa-trophy mr-2"></i>Awards
                    </button>
                </div>
            </div>
        </section>

        <!-- Gallery Grid -->
        <section class="py-20 bg-gray-50">
            <div class="container mx-auto px-4">
                <div id="gallery-container" class="gallery-grid">
                    <!-- Gallery items will be dynamically inserted here -->
                </div>
                
                <!-- Empty State -->
                <div id="empty-state" class="hidden text-center py-20">
                    <i class="fas fa-images text-6xl text-gray-300 mb-4"></i>
                    <h3 class="text-2xl font-bold text-gray-600 mb-2">No images in this category yet</h3>
                    <p class="text-gray-500">Try selecting a different category</p>
                </div>
            </div>
        </section>

        <!-- Stats Section -->
        <section class="py-16 bg-black text-white">
            <div class="container mx-auto px-4">
                <div class="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
                    <div>
                        <div class="text-5xl font-black text-yellow-500 mb-2" id="stats-workshops">50+</div>
                        <div class="text-gray-400 font-semibold">Workshops Conducted</div>
                    </div>
                    <div>
                        <div class="text-5xl font-black text-yellow-500 mb-2" id="stats-students">500+</div>
                        <div class="text-gray-400 font-semibold">Students Trained</div>
                    </div>
                    <div>
                        <div class="text-5xl font-black text-yellow-500 mb-2" id="stats-projects">100+</div>
                        <div class="text-gray-400 font-semibold">Projects Built</div>
                    </div>
                    <div>
                        <div class="text-5xl font-black text-yellow-500 mb-2" id="stats-universities">20+</div>
                        <div class="text-gray-400 font-semibold">University Partners</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-20 bg-gradient-to-br from-yellow-500 to-yellow-600">
            <div class="container mx-auto px-4 text-center">
                <h2 class="text-4xl md:text-5xl font-black text-black mb-6">
                    Ready to Be Part of Our Journey?
                </h2>
                <p class="text-xl text-black/80 mb-8 max-w-2xl mx-auto">
                    Join hundreds of students who have transformed their careers through hands-on robotics and IoT training
                </p>
                <div class="flex flex-wrap justify-center gap-4">
                    <a href="/" class="bg-black hover:bg-gray-900 text-yellow-500 font-black px-12 py-5 rounded-full text-xl transition-all transform hover:scale-105 shadow-2xl">
                        <i class="fas fa-rocket mr-2"></i>Enroll Now
                    </a>
                    <a href="https://wa.me/919137361474?text=Hi!%20I%20want%20to%20know%20more%20about%20PassionBots%20programs!" 
                       target="_blank"
                       class="bg-white hover:bg-gray-100 text-black font-black px-12 py-5 rounded-full text-xl transition-all transform hover:scale-105 shadow-2xl">
                        <i class="fab fa-whatsapp mr-2"></i>Contact Us
                    </a>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-black text-white py-12">
            <div class="container mx-auto px-4 text-center">
                <h3 class="text-3xl font-black mb-6">Passion<span class="text-yellow-500">Bots</span></h3>
                <div class="flex flex-wrap justify-center gap-6 mb-8">
                    <a href="tel:+919137361474" class="text-gray-400 hover:text-yellow-500 transition-colors">
                        <i class="fas fa-phone mr-2"></i>+91 91373 61474
                    </a>
                    <a href="mailto:info@passionbots.in" class="text-gray-400 hover:text-yellow-500 transition-colors">
                        <i class="fas fa-envelope mr-2"></i>info@passionbots.in
                    </a>
                    <a href="https://www.passionbots.in" target="_blank" class="text-gray-400 hover:text-yellow-500 transition-colors">
                        <i class="fas fa-globe mr-2"></i>www.passionbots.in
                    </a>
                </div>
                <div class="border-t border-gray-800 pt-6">
                    <p class="text-gray-400">&copy; 2026 PassionBots. All rights reserved. | <span class="text-yellow-500 font-bold">Building Future Engineers</span></p>
                </div>
            </div>
        </footer>

        <!-- Lightbox Modal -->
        <div id="lightbox" class="lightbox" onclick="closeLightbox()">
            <button onclick="closeLightbox()" class="absolute top-8 right-8 text-white text-4xl hover:text-yellow-500 transition-colors z-10">
                <i class="fas fa-times"></i>
            </button>
            <button onclick="previousImage(event)" class="absolute left-8 top-1/2 -translate-y-1/2 text-white text-5xl hover:text-yellow-500 transition-colors z-10">
                <i class="fas fa-chevron-left"></i>
            </button>
            <button onclick="nextImage(event)" class="absolute right-8 top-1/2 -translate-y-1/2 text-white text-5xl hover:text-yellow-500 transition-colors z-10">
                <i class="fas fa-chevron-right"></i>
            </button>
            <div class="text-center">
                <img id="lightbox-img" src="" alt="" onclick="event.stopPropagation()">
                <div class="mt-6 text-white">
                    <h3 id="lightbox-title" class="text-2xl font-bold mb-2"></h3>
                    <p id="lightbox-desc" class="text-gray-300"></p>
                    <p id="lightbox-date" class="text-sm text-gray-400 mt-2"></p>
                </div>
            </div>
        </div>

        <script>
            // Gallery data - Replace these URLs with your actual Google Drive image URLs
            // To get direct image links from Google Drive:
            // 1. Right-click image > Get link > Change to "Anyone with the link"
            // 2. Copy the file ID from the URL
            // 3. Use format: https://drive.google.com/uc?export=view&id=FILE_ID
            
            const galleryData = [
                // WORKSHOPS
                {
                    id: 1,
                    category: 'workshops',
                    title: 'IoT Workshop at VIT',
                    description: 'Hands-on IoT and robotics training session with 100+ students',
                    date: 'January 2024',
                    image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800&q=80',
                },
                {
                    id: 2,
                    category: 'workshops',
                    title: 'Arduino Basics Workshop',
                    description: 'Introduction to microcontrollers and embedded systems',
                    date: 'February 2024',
                    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&q=80',
                },
                {
                    id: 3,
                    category: 'workshops',
                    title: 'Robotics Bootcamp',
                    description: 'Intensive 2-day robotics training program',
                    date: 'March 2024',
                    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80',
                },
                
                // EVENTS
                {
                    id: 4,
                    category: 'events',
                    title: 'Tech Fest 2024',
                    description: 'Annual technology exhibition showcasing student projects',
                    date: 'April 2024',
                    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
                },
                {
                    id: 5,
                    category: 'events',
                    title: 'Robotics Competition',
                    description: 'Inter-college robotics challenge with 50+ teams',
                    date: 'May 2024',
                    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=80',
                },
                {
                    id: 6,
                    category: 'events',
                    title: 'Industry Meet 2024',
                    description: 'Networking event with leading robotics companies',
                    date: 'June 2024',
                    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
                },
                
                // PROJECTS
                {
                    id: 7,
                    category: 'projects',
                    title: 'Autonomous Delivery Robot',
                    description: 'Student-built delivery robot with GPS navigation',
                    date: 'July 2024',
                    image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=800&q=80',
                },
                {
                    id: 8,
                    category: 'projects',
                    title: 'Smart Home Automation',
                    description: 'IoT-based home automation system',
                    date: 'August 2024',
                    image: 'https://images.unsplash.com/photo-1558089687-5e675ae0c69f?w=800&q=80',
                },
                {
                    id: 9,
                    category: 'projects',
                    title: 'Drone Navigation System',
                    description: 'Autonomous drone with obstacle avoidance',
                    date: 'September 2024',
                    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80',
                },
                
                // TEAM
                {
                    id: 10,
                    category: 'team',
                    title: 'PassionBots Team 2024',
                    description: 'Our dedicated team of mentors and trainers',
                    date: 'October 2024',
                    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
                },
                {
                    id: 11,
                    category: 'team',
                    title: 'Student Mentors',
                    description: 'Peer-to-peer learning and mentorship program',
                    date: 'October 2024',
                    image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=80',
                },
                {
                    id: 12,
                    category: 'team',
                    title: 'Teaching Staff',
                    description: 'Expert instructors with industry experience',
                    date: 'November 2024',
                    image: 'https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=800&q=80',
                },
                
                // AWARDS
                {
                    id: 13,
                    category: 'awards',
                    title: 'Best Training Institute 2024',
                    description: 'Recognized for excellence in technical education',
                    date: 'November 2024',
                    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800&q=80',
                },
                {
                    id: 14,
                    category: 'awards',
                    title: 'Innovation Award',
                    description: 'Award for innovative teaching methodologies',
                    date: 'December 2024',
                    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80',
                },
                {
                    id: 15,
                    category: 'awards',
                    title: 'Student Excellence Award',
                    description: 'Celebrating outstanding student achievements',
                    date: 'December 2024',
                    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=800&q=80',
                },
            ];
            
            let currentFilter = 'all';
            let currentImageIndex = 0;
            let filteredImages = [];
            
            // Initialize gallery
            function initGallery() {
                renderGallery('all');
            }
            
            // Render gallery
            function renderGallery(filter) {
                const container = document.getElementById('gallery-container');
                const emptyState = document.getElementById('empty-state');
                
                filteredImages = filter === 'all' 
                    ? galleryData 
                    : galleryData.filter(item => item.category === filter);
                
                if (filteredImages.length === 0) {
                    container.innerHTML = '';
                    emptyState.classList.remove('hidden');
                    return;
                }
                
                emptyState.classList.add('hidden');
                
                container.innerHTML = filteredImages.map((item, index) => \`
                    <div class="gallery-item fade-in" onclick="openLightbox(\${index})" style="animation-delay: \${index * 0.1}s">
                        <img src="\${item.image}" alt="\${item.title}" loading="lazy">
                        <div class="gallery-overlay">
                            <h3 class="text-white font-bold text-lg mb-2">\${item.title}</h3>
                            <p class="text-gray-300 text-sm mb-2">\${item.description}</p>
                            <p class="text-yellow-500 text-xs font-semibold">
                                <i class="far fa-calendar mr-1"></i>\${item.date}
                            </p>
                        </div>
                    </div>
                \`).join('');
            }
            
            // Filter gallery
            function filterGallery(category) {
                currentFilter = category;
                renderGallery(category);
                
                // Update active button
                document.querySelectorAll('.filter-btn').forEach(btn => {
                    btn.classList.remove('active', 'bg-yellow-500', 'text-black');
                    btn.classList.add('bg-gray-200', 'text-gray-800');
                });
                event.target.classList.add('active', 'bg-yellow-500', 'text-black');
                event.target.classList.remove('bg-gray-200', 'text-gray-800');
            }
            
            // Open lightbox
            function openLightbox(index) {
                currentImageIndex = index;
                const item = filteredImages[index];
                const lightbox = document.getElementById('lightbox');
                const img = document.getElementById('lightbox-img');
                const title = document.getElementById('lightbox-title');
                const desc = document.getElementById('lightbox-desc');
                const date = document.getElementById('lightbox-date');
                
                img.src = item.image;
                title.textContent = item.title;
                desc.textContent = item.description;
                date.textContent = item.date;
                
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
            
            // Close lightbox
            function closeLightbox() {
                document.getElementById('lightbox').classList.remove('active');
                document.body.style.overflow = 'auto';
            }
            
            // Previous image
            function previousImage(e) {
                e.stopPropagation();
                currentImageIndex = (currentImageIndex - 1 + filteredImages.length) % filteredImages.length;
                openLightbox(currentImageIndex);
            }
            
            // Next image
            function nextImage(e) {
                e.stopPropagation();
                currentImageIndex = (currentImageIndex + 1) % filteredImages.length;
                openLightbox(currentImageIndex);
            }
            
            // Keyboard navigation
            document.addEventListener('keydown', (e) => {
                if (!document.getElementById('lightbox').classList.contains('active')) return;
                
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowLeft') previousImage(e);
                if (e.key === 'ArrowRight') nextImage(e);
            });
            
            // Initialize on load
            window.addEventListener('DOMContentLoaded', initGallery);
        </script>
    </body>
    </html>
  `)
})

// Model Rocketry Workshop Page
app.get('/model-rocketry', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Model Rocketry Workshop | PassionBots - 3-Day Hands-On Workshop</title>
        <meta name="description" content="3-day Model Rocketry workshop with Anant Vega collaboration. Hands-on rocket building, launches, and complete kit included. Fee: ₹2,500 per student.">
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script>
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'passion-dark': '#0a0e27',
                  'passion-blue': '#1a237e',
                  'passion-yellow': '#ffd700',
                  'passion-orange': '#ff6b35'
                }
              }
            }
          }
        </script>
        <style>
          .rocket-bg { background: linear-gradient(135deg, #0a0e27 0%, #1a237e 100%); }
          .tech-pattern {
            background-image: 
              linear-gradient(rgba(255,215,0,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,215,0,0.05) 1px, transparent 1px);
            background-size: 50px 50px;
          }
        </style>
    </head>
    <body class="bg-gray-50">
        <!-- Navigation -->
        <nav class="bg-passion-dark border-b-4 border-passion-yellow fixed w-full top-0 z-50">
            <div class="container mx-auto px-6 py-4">
                <div class="flex items-center justify-between">
                    <a href="/" class="text-2xl font-black text-white">
                        <span class="text-white">Passion</span><span class="text-passion-yellow">Bots</span>
                    </a>
                    <a href="/" class="text-white hover:text-passion-yellow transition-colors">
                        <i class="fas fa-arrow-left mr-2"></i>Back to Home
                    </a>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="rocket-bg tech-pattern pt-32 pb-20">
            <div class="container mx-auto px-6">
                <div class="max-w-5xl mx-auto text-center">
                    <div class="inline-block bg-passion-orange/20 border-2 border-passion-orange text-passion-orange px-6 py-2 rounded-full font-bold mb-6">
                        <i class="fas fa-handshake mr-2"></i>In Collaboration with Anant Vega
                    </div>
                    <h1 class="text-5xl md:text-6xl font-black text-white mb-6">
                        Model Rocketry<br/>
                        <span class="text-passion-yellow">3-Day Masterclass</span>
                    </h1>
                    <p class="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
                        Build, launch, and learn the science of rocketry through hands-on workshops. From classroom theory to supervised launches!
                    </p>
                    
                    <!-- Key Highlights -->
                    <div class="grid md:grid-cols-3 gap-6 mb-10">
                        <div class="bg-white/10 backdrop-blur-sm border-2 border-passion-yellow/30 rounded-xl p-6">
                            <div class="text-4xl mb-3">🚀</div>
                            <div class="text-3xl font-black text-passion-yellow mb-2">3 Days</div>
                            <div class="text-gray-300">Full Workshop</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm border-2 border-passion-yellow/30 rounded-xl p-6">
                            <div class="text-4xl mb-3">📦</div>
                            <div class="text-3xl font-black text-passion-yellow mb-2">Complete Kit</div>
                            <div class="text-gray-300">Per Student</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm border-2 border-passion-yellow/30 rounded-xl p-6">
                            <div class="text-4xl mb-3">💰</div>
                            <div class="text-3xl font-black text-passion-yellow mb-2">₹2,500</div>
                            <div class="text-gray-300">Per Student</div>
                        </div>
                    </div>

                    <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20register%20for%20the%20Model%20Rocketry%203-Day%20Workshop.%20Please%20share%20details!" 
                       target="_blank"
                       class="inline-block bg-passion-yellow hover:bg-yellow-400 text-black font-black px-10 py-5 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl">
                        <i class="fab fa-whatsapp mr-3"></i>Register Now via WhatsApp
                    </a>
                </div>
            </div>
        </section>

        <!-- Workshop Overview -->
        <section class="py-20 bg-white" id="details">
            <div class="container mx-auto px-6">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-gray-800 mb-4">Workshop Overview</h2>
                        <p class="text-xl text-gray-600">A comprehensive 3-day journey into the world of rocketry</p>
                    </div>

                    <div class="grid md:grid-cols-2 gap-12 mb-16">
                        <div class="space-y-6">
                            <h3 class="text-3xl font-black text-gray-800 mb-6 flex items-center">
                                <i class="fas fa-info-circle text-passion-yellow mr-3"></i>
                                Key Details
                            </h3>
                            <div class="bg-gray-50 border-l-4 border-passion-yellow p-6 rounded-r-xl">
                                <div class="flex items-start mb-4">
                                    <i class="fas fa-calendar text-passion-yellow text-2xl mr-4 mt-1"></i>
                                    <div>
                                        <h4 class="font-black text-lg mb-1">Duration</h4>
                                        <p class="text-gray-600">3 Full Days (Morning to Evening Sessions)</p>
                                    </div>
                                </div>
                                <div class="flex items-start mb-4">
                                    <i class="fas fa-rupee-sign text-passion-yellow text-2xl mr-4 mt-1"></i>
                                    <div>
                                        <h4 class="font-black text-lg mb-1">Workshop Fee</h4>
                                        <p class="text-gray-600">₹2,500 per student (All-inclusive with kit)</p>
                                    </div>
                                </div>
                                <div class="flex items-start mb-4">
                                    <i class="fas fa-box text-passion-yellow text-2xl mr-4 mt-1"></i>
                                    <div>
                                        <h4 class="font-black text-lg mb-1">Kit Included</h4>
                                        <p class="text-gray-600">Complete model rocket kit for each student</p>
                                    </div>
                                </div>
                                <div class="flex items-start">
                                    <i class="fas fa-certificate text-passion-yellow text-2xl mr-4 mt-1"></i>
                                    <div>
                                        <h4 class="font-black text-lg mb-1">Certification</h4>
                                        <p class="text-gray-600">Workshop completion certificate</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="space-y-6">
                            <h3 class="text-3xl font-black text-gray-800 mb-6 flex items-center">
                                <i class="fas fa-rocket text-passion-orange mr-3"></i>
                                What You'll Learn
                            </h3>
                            <div class="space-y-4">
                                <div class="flex items-start">
                                    <div class="w-10 h-10 bg-passion-yellow rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                        <i class="fas fa-check text-black font-bold"></i>
                                    </div>
                                    <div>
                                        <h4 class="font-bold text-lg mb-1">Rocket Science Fundamentals</h4>
                                        <p class="text-gray-600">Newton's laws, thrust, drag, aerodynamics</p>
                                    </div>
                                </div>
                                <div class="flex items-start">
                                    <div class="w-10 h-10 bg-passion-yellow rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                        <i class="fas fa-check text-black font-bold"></i>
                                    </div>
                                    <div>
                                        <h4 class="font-bold text-lg mb-1">Hands-On Rocket Building</h4>
                                        <p class="text-gray-600">Assemble your own functional model rocket</p>
                                    </div>
                                </div>
                                <div class="flex items-start">
                                    <div class="w-10 h-10 bg-passion-yellow rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                        <i class="fas fa-check text-black font-bold"></i>
                                    </div>
                                    <div>
                                        <h4 class="font-bold text-lg mb-1">Launch Operations</h4>
                                        <p class="text-gray-600">Safe launch procedures and supervised flights</p>
                                    </div>
                                </div>
                                <div class="flex items-start">
                                    <div class="w-10 h-10 bg-passion-yellow rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                        <i class="fas fa-check text-black font-bold"></i>
                                    </div>
                                    <div>
                                        <h4 class="font-bold text-lg mb-1">Recovery Systems</h4>
                                        <p class="text-gray-600">Parachute deployment and safe landing</p>
                                    </div>
                                </div>
                                <div class="flex items-start">
                                    <div class="w-10 h-10 bg-passion-yellow rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                        <i class="fas fa-check text-black font-bold"></i>
                                    </div>
                                    <div>
                                        <h4 class="font-bold text-lg mb-1">Group Activities</h4>
                                        <p class="text-gray-600">Teamwork, competitions, and collaborative launches</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 3-Day Schedule -->
        <section class="py-20 bg-gray-100">
            <div class="container mx-auto px-6">
                <div class="max-w-5xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-gray-800 mb-4">3-Day Schedule</h2>
                        <p class="text-xl text-gray-600">Structured learning from theory to launch</p>
                    </div>

                    <div class="space-y-8">
                        <!-- Day 1 -->
                        <div class="bg-white rounded-2xl shadow-xl overflow-hidden border-l-8 border-passion-yellow">
                            <div class="p-8">
                                <div class="flex items-center mb-6">
                                    <div class="w-16 h-16 bg-passion-yellow rounded-full flex items-center justify-center text-2xl font-black mr-4">
                                        1
                                    </div>
                                    <div>
                                        <h3 class="text-3xl font-black text-gray-800">Day 1: Foundations</h3>
                                        <p class="text-gray-600">Introduction & Theory Basics</p>
                                    </div>
                                </div>
                                <div class="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 class="font-bold text-lg mb-3 text-passion-orange">Morning Session</h4>
                                        <ul class="space-y-2 text-gray-700">
                                            <li><i class="fas fa-circle text-passion-yellow text-xs mr-2"></i>Introduction to Rocketry</li>
                                            <li><i class="fas fa-circle text-passion-yellow text-xs mr-2"></i>History of Space Exploration</li>
                                            <li><i class="fas fa-circle text-passion-yellow text-xs mr-2"></i>Newton's Laws of Motion</li>
                                            <li><i class="fas fa-circle text-passion-yellow text-xs mr-2"></i>Rocket Components Overview</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 class="font-bold text-lg mb-3 text-passion-orange">Afternoon Session</h4>
                                        <ul class="space-y-2 text-gray-700">
                                            <li><i class="fas fa-circle text-passion-yellow text-xs mr-2"></i>Aerodynamics Basics</li>
                                            <li><i class="fas fa-circle text-passion-yellow text-xs mr-2"></i>Thrust & Drag Forces</li>
                                            <li><i class="fas fa-circle text-passion-yellow text-xs mr-2"></i>Safety Protocols</li>
                                            <li><i class="fas fa-circle text-passion-yellow text-xs mr-2"></i>Kit Unboxing & Inspection</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Day 2 -->
                        <div class="bg-white rounded-2xl shadow-xl overflow-hidden border-l-8 border-passion-orange">
                            <div class="p-8">
                                <div class="flex items-center mb-6">
                                    <div class="w-16 h-16 bg-passion-orange rounded-full flex items-center justify-center text-2xl font-black text-white mr-4">
                                        2
                                    </div>
                                    <div>
                                        <h3 class="text-3xl font-black text-gray-800">Day 2: Building</h3>
                                        <p class="text-gray-600">Hands-On Rocket Assembly</p>
                                    </div>
                                </div>
                                <div class="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 class="font-bold text-lg mb-3 text-passion-orange">Morning Session</h4>
                                        <ul class="space-y-2 text-gray-700">
                                            <li><i class="fas fa-circle text-passion-orange text-xs mr-2"></i>Body Tube Assembly</li>
                                            <li><i class="fas fa-circle text-passion-orange text-xs mr-2"></i>Nose Cone Installation</li>
                                            <li><i class="fas fa-circle text-passion-orange text-xs mr-2"></i>Fin Attachment & Alignment</li>
                                            <li><i class="fas fa-circle text-passion-orange text-xs mr-2"></i>Motor Mount Construction</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 class="font-bold text-lg mb-3 text-passion-orange">Afternoon Session</h4>
                                        <ul class="space-y-2 text-gray-700">
                                            <li><i class="fas fa-circle text-passion-orange text-xs mr-2"></i>Parachute System Integration</li>
                                            <li><i class="fas fa-circle text-passion-orange text-xs mr-2"></i>Recovery Mechanism Setup</li>
                                            <li><i class="fas fa-circle text-passion-orange text-xs mr-2"></i>Final Assembly & Testing</li>
                                            <li><i class="fas fa-circle text-passion-orange text-xs mr-2"></i>Painting & Customization</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Day 3 -->
                        <div class="bg-white rounded-2xl shadow-xl overflow-hidden border-l-8 border-green-500">
                            <div class="p-8">
                                <div class="flex items-center mb-6">
                                    <div class="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-2xl font-black text-white mr-4">
                                        3
                                    </div>
                                    <div>
                                        <h3 class="text-3xl font-black text-gray-800">Day 3: Launch!</h3>
                                        <p class="text-gray-600">Supervised Group Launches & Certification</p>
                                    </div>
                                </div>
                                <div class="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <h4 class="font-bold text-lg mb-3 text-green-600">Morning Session</h4>
                                        <ul class="space-y-2 text-gray-700">
                                            <li><i class="fas fa-circle text-green-500 text-xs mr-2"></i>Pre-Launch Checks</li>
                                            <li><i class="fas fa-circle text-green-500 text-xs mr-2"></i>Launch Site Setup</li>
                                            <li><i class="fas fa-circle text-green-500 text-xs mr-2"></i>Safety Briefing & Protocols</li>
                                            <li><i class="fas fa-circle text-green-500 text-xs mr-2"></i>Group Launch Session 1</li>
                                        </ul>
                                    </div>
                                    <div>
                                        <h4 class="font-bold text-lg mb-3 text-green-600">Afternoon Session</h4>
                                        <ul class="space-y-2 text-gray-700">
                                            <li><i class="fas fa-circle text-green-500 text-xs mr-2"></i>Group Launch Session 2</li>
                                            <li><i class="fas fa-circle text-green-500 text-xs mr-2"></i>Flight Data Analysis</li>
                                            <li><i class="fas fa-circle text-green-500 text-xs mr-2"></i>Discussion & Q&A</li>
                                            <li><i class="fas fa-circle text-green-500 text-xs mr-2"></i>Certificate Distribution</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Kit Details -->
        <section class="py-20 bg-white" id="kit">
            <div class="container mx-auto px-6">
                <div class="max-w-5xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-gray-800 mb-4">Complete Rocket Kit Included</h2>
                        <p class="text-xl text-gray-600">Everything you need to build and launch your rocket</p>
                    </div>

                    <div class="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl shadow-xl p-10 border-4 border-passion-yellow">
                        <div class="grid md:grid-cols-3 gap-8">
                            <div class="text-center">
                                <div class="w-20 h-20 bg-passion-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i class="fas fa-rocket text-black text-3xl"></i>
                                </div>
                                <h3 class="font-black text-xl mb-2">Body Components</h3>
                                <p class="text-gray-600">Body tube, nose cone, fins, motor mount</p>
                            </div>
                            <div class="text-center">
                                <div class="w-20 h-20 bg-passion-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i class="fas fa-parachute-box text-black text-3xl"></i>
                                </div>
                                <h3 class="font-black text-xl mb-2">Recovery System</h3>
                                <p class="text-gray-600">Parachute, shock cord, wadding</p>
                            </div>
                            <div class="text-center">
                                <div class="w-20 h-20 bg-passion-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                                    <i class="fas fa-fire text-black text-3xl"></i>
                                </div>
                                <h3 class="font-black text-xl mb-2">Launch Supplies</h3>
                                <p class="text-gray-600">Motors, igniters, launch controller access</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-20 rocket-bg tech-pattern">
            <div class="container mx-auto px-6">
                <div class="max-w-4xl mx-auto text-center">
                    <h2 class="text-4xl md:text-5xl font-black text-white mb-6">
                        Ready to Launch Your Rocketry Journey?
                    </h2>
                    <p class="text-xl text-gray-300 mb-10">
                        Join our next 3-day workshop and experience the thrill of building and launching your own rocket!
                    </p>
                    
                    <div class="bg-white/10 backdrop-blur-sm border-2 border-passion-yellow rounded-2xl p-8 mb-10">
                        <div class="text-6xl font-black text-passion-yellow mb-4">₹2,500</div>
                        <div class="text-xl text-white mb-2">Per Student | 3 Days | Complete Kit</div>
                        <div class="text-gray-300">All materials, supervision, and certification included</div>
                    </div>

                    <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20register%20for%20the%20Model%20Rocketry%203-Day%20Workshop%20(₹2,500).%20Please%20share%20available%20dates%20and%20details!" 
                       target="_blank"
                       class="inline-block bg-passion-yellow hover:bg-yellow-400 text-black font-black px-10 py-5 rounded-full text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl">
                        <i class="fab fa-whatsapp mr-3"></i>Register via WhatsApp
                    </a>

                    <p class="text-gray-400 mt-6">
                        <i class="fas fa-phone mr-2"></i>Call us: +91 91373 61474
                    </p>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-passion-dark text-white py-12">
            <div class="container mx-auto px-6">
                <div class="text-center">
                    <div class="text-2xl font-black mb-4">
                        <span class="text-white">Passion</span><span class="text-passion-yellow">Bots</span>
                    </div>
                    <p class="text-gray-400 mb-6">In collaboration with Anant Vega | Dot Explorations</p>
                    <div class="flex items-center justify-center gap-6 text-gray-400">
                        <a href="tel:+919137361474" class="hover:text-passion-yellow transition-colors">
                            <i class="fas fa-phone mr-2"></i>+91 91373 61474
                        </a>
                        <a href="mailto:info@passionbots.in" class="hover:text-passion-yellow transition-colors">
                            <i class="fas fa-envelope mr-2"></i>info@passionbots.in
                        </a>
                        <a href="https://www.passionbots.in" target="_blank" class="hover:text-passion-yellow transition-colors">
                            <i class="fas fa-globe mr-2"></i>passionbots.in
                        </a>
                    </div>
                    <div class="mt-6 pt-6 border-t border-gray-700 text-gray-500">
                        &copy; 2026 PassionBots. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    </body>
    </html>
  `)
})

// AR/VR Training Programs & Internships
app.get('/ar-vr-programs', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AR/VR Training Programs & Internships | PassionBots - Your Gateway to the Metaverse</title>
        <meta name="description" content="Master AR/VR Development with Unity 3D. Choose from 8-week structured courses, intensive internships, or corporate training. 500+ students trained. Placement assistance included.">
        
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
        <script>
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'passion-dark': '#0a0e27',
                  'passion-yellow': '#ffd700',
                  'meta-blue': '#0866ff',
                  'meta-cyan': '#00d9ff',
                  'vr-purple': '#8b5cf6',
                  'ar-green': '#10b981'
                }
              }
            }
          }
        </script>
        <style>
          .meta-gradient {
            background: linear-gradient(135deg, #0a0e27 0%, #1e1b4b 50%, #312e81 100%);
          }
          .glow {
            box-shadow: 0 0 20px rgba(139, 92, 246, 0.5);
          }
          .card-hover {
            transition: all 0.3s ease;
          }
          .card-hover:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(139, 92, 246, 0.3);
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          .float-animation {
            animation: float 3s ease-in-out infinite;
          }
          @keyframes pulse-glow {
            0%, 100% { box-shadow: 0 0 20px rgba(139, 92, 246, 0.5); }
            50% { box-shadow: 0 0 40px rgba(139, 92, 246, 0.8); }
          }
          .pulse-glow {
            animation: pulse-glow 2s ease-in-out infinite;
          }
        </style>
    </head>
    <body class="bg-gray-900 text-white">
        <!-- Navigation -->
        <nav class="bg-passion-dark border-b border-gray-800 fixed w-full top-0 z-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-16">
                    <div class="flex items-center space-x-3">
                        <i class="fas fa-vr-cardboard text-3xl text-vr-purple"></i>
                        <span class="text-xl font-bold bg-gradient-to-r from-meta-cyan to-vr-purple bg-clip-text text-transparent">
                            PassionBots XR
                        </span>
                    </div>
                    <div class="hidden md:flex space-x-6">
                        <a href="#programs" class="hover:text-meta-cyan transition">Programs</a>
                        <a href="#comparison" class="hover:text-meta-cyan transition">Compare</a>
                        <a href="#syllabus" class="hover:text-meta-cyan transition">Syllabus</a>
                        <a href="#testimonials" class="hover:text-meta-cyan transition">Success Stories</a>
                        <a href="#contact" class="hover:text-meta-cyan transition">Contact</a>
                    </div>
                    <a href="#apply" class="bg-gradient-to-r from-vr-purple to-meta-cyan px-6 py-2 rounded-full font-semibold hover:shadow-lg transition glow">
                        Enroll Now
                    </a>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="meta-gradient pt-24 pb-16 relative overflow-hidden">
            <div class="absolute inset-0 opacity-10">
                <div class="absolute top-20 left-10 w-72 h-72 bg-vr-purple rounded-full blur-3xl float-animation"></div>
                <div class="absolute bottom-20 right-10 w-96 h-96 bg-meta-cyan rounded-full blur-3xl float-animation" style="animation-delay: 1.5s;"></div>
            </div>
            
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="text-center mb-12">
                    <div class="inline-flex items-center space-x-2 bg-vr-purple/20 border border-vr-purple px-4 py-2 rounded-full mb-6">
                        <i class="fas fa-fire text-orange-500"></i>
                        <span class="text-sm font-semibold">500+ Students Trained & Placed</span>
                    </div>
                    
                    <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                        YOUR GATEWAY TO THE
                        <span class="block bg-gradient-to-r from-meta-cyan via-vr-purple to-pink-500 bg-clip-text text-transparent">
                            METAVERSE
                        </span>
                    </h1>
                    
                    <p class="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                        Master AR/VR Development with Unity 3D. From 8-week structured courses to intensive industry internships.
                    </p>
                    
                    <div class="flex flex-wrap justify-center gap-4 mb-12">
                        <div class="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/20">
                            <div class="text-3xl font-bold text-meta-cyan">4-8</div>
                            <div class="text-sm text-gray-300">Weeks Duration</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/20">
                            <div class="text-3xl font-bold text-vr-purple">Unity 3D</div>
                            <div class="text-sm text-gray-300">Core Platform</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/20">
                            <div class="text-3xl font-bold text-ar-green">C# + AR/VR</div>
                            <div class="text-sm text-gray-300">Tech Stack</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/20">
                            <div class="text-3xl font-bold text-passion-yellow">100%</div>
                            <div class="text-sm text-gray-300">Project Based</div>
                        </div>
                    </div>
                    
                    <div class="flex flex-wrap justify-center gap-4">
                        <a href="#programs" class="bg-gradient-to-r from-vr-purple to-meta-cyan px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition pulse-glow">
                            <i class="fas fa-graduation-cap mr-2"></i>
                            Explore Programs
                        </a>
                        <a href="#comparison" class="bg-white/10 backdrop-blur-sm border border-white/30 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition">
                            <i class="fas fa-chart-bar mr-2"></i>
                            Compare Options
                        </a>
                    </div>
                </div>
                
                <!-- Hero Image/3D Visualization -->
                <div class="mt-16 relative">
                    <img src="https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=1200&h=600&fit=crop" 
                         alt="VR Development" 
                         class="rounded-2xl shadow-2xl border border-white/20 w-full max-w-5xl mx-auto"
                         style="box-shadow: 0 25px 50px rgba(139, 92, 246, 0.3);">
                </div>
            </div>
        </section>

        <!-- Programs Section -->
        <section id="programs" class="py-20 bg-gray-900">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16">
                    <h2 class="text-4xl md:text-5xl font-bold mb-4">
                        Choose Your <span class="text-meta-cyan">Learning Path</span>
                    </h2>
                    <p class="text-xl text-gray-400">3 distinct programs tailored to your career goals</p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-8">
                    <!-- Internshala Training -->
                    <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 card-hover relative overflow-hidden">
                        <div class="absolute top-0 right-0 bg-ar-green text-white px-4 py-1 rounded-bl-xl text-sm font-bold">
                            BEGINNER FRIENDLY
                        </div>
                        <div class="mb-6">
                            <i class="fas fa-graduation-cap text-5xl text-ar-green mb-4"></i>
                            <h3 class="text-2xl font-bold mb-2">Internshala Trainings</h3>
                            <p class="text-gray-400 mb-4">AR/VR Specialization</p>
                        </div>
                        
                        <div class="space-y-3 mb-6">
                            <div class="flex items-center space-x-2">
                                <i class="fas fa-clock text-ar-green"></i>
                                <span><strong>Duration:</strong> ~8 Weeks</span>
                            </div>
                            <div class="flex items-center space-x-2">
                                <i class="fas fa-laptop text-ar-green"></i>
                                <span><strong>Mode:</strong> Online + 1:1 Support</span>
                            </div>
                            <div class="flex items-center space-x-2">
                                <i class="fas fa-rupee-sign text-ar-green"></i>
                                <span><strong>Cost:</strong> ₹3,000 - 5,000</span>
                            </div>
                        </div>
                        
                        <div class="border-t border-gray-700 pt-4 mb-6">
                            <h4 class="font-semibold mb-2 text-ar-green">What You'll Learn:</h4>
                            <ul class="space-y-2 text-sm text-gray-400">
                                <li><i class="fas fa-check text-ar-green mr-2"></i>C# Fundamentals</li>
                                <li><i class="fas fa-check text-ar-green mr-2"></i>Unity Engine Basics</li>
                                <li><i class="fas fa-check text-ar-green mr-2"></i>AR Project Setup (ARCore/ARKit)</li>
                                <li><i class="fas fa-check text-ar-green mr-2"></i>VR Features & Interactions</li>
                                <li><i class="fas fa-check text-ar-green mr-2"></i>Interactive Cube App (Capstone)</li>
                            </ul>
                        </div>
                        
                        <div class="border-t border-gray-700 pt-4 mb-6">
                            <h4 class="font-semibold mb-2 text-ar-green">Career Support:</h4>
                            <ul class="space-y-2 text-sm text-gray-400">
                                <li><i class="fas fa-briefcase text-ar-green mr-2"></i>Internship & Job Leads</li>
                                <li><i class="fas fa-user-tie text-ar-green mr-2"></i>Recruiter Visibility</li>
                                <li><i class="fas fa-file-alt text-ar-green mr-2"></i>Resume Building Guide</li>
                            </ul>
                        </div>
                        
                        <a href="#apply" class="block bg-gradient-to-r from-ar-green to-emerald-600 text-center py-3 rounded-xl font-bold hover:shadow-lg transition">
                            Enroll Now <i class="fas fa-arrow-right ml-2"></i>
                        </a>
                    </div>
                    
                    <!-- Pantech eLearning -->
                    <div class="bg-gradient-to-br from-vr-purple to-purple-900 rounded-2xl p-8 border-2 border-vr-purple card-hover relative overflow-hidden transform scale-105">
                        <div class="absolute top-0 right-0 bg-passion-yellow text-gray-900 px-4 py-1 rounded-bl-xl text-sm font-bold">
                            MOST POPULAR
                        </div>
                        <div class="mb-6">
                            <i class="fas fa-project-diagram text-5xl text-passion-yellow mb-4"></i>
                            <h3 class="text-2xl font-bold mb-2">Pantech eLearning</h3>
                            <p class="text-gray-300 mb-4">AR/VR Unity Internship</p>
                        </div>
                        
                        <div class="space-y-3 mb-6">
                            <div class="flex items-center space-x-2">
                                <i class="fas fa-clock text-passion-yellow"></i>
                                <span><strong>Duration:</strong> 2 Months</span>
                            </div>
                            <div class="flex items-center space-x-2">
                                <i class="fas fa-laptop text-passion-yellow"></i>
                                <span><strong>Mode:</strong> Online + Industry Mentoring</span>
                            </div>
                            <div class="flex items-center space-x-2">
                                <i class="fas fa-rupee-sign text-passion-yellow"></i>
                                <span><strong>Cost:</strong> ₹800 - 2,500</span>
                            </div>
                        </div>
                        
                        <div class="border-t border-white/20 pt-4 mb-6">
                            <h4 class="font-semibold mb-2 text-passion-yellow">What You'll Build:</h4>
                            <ul class="space-y-2 text-sm">
                                <li><i class="fas fa-check text-passion-yellow mr-2"></i>8+ Live Projects Portfolio</li>
                                <li><i class="fas fa-check text-passion-yellow mr-2"></i>ARCore & Vuforia Apps</li>
                                <li><i class="fas fa-check text-passion-yellow mr-2"></i>3D Modeling & Animation</li>
                                <li><i class="fas fa-check text-passion-yellow mr-2"></i>Hardware Integration (IMU)</li>
                                <li><i class="fas fa-check text-passion-yellow mr-2"></i>Arduino Connectivity</li>
                            </ul>
                        </div>
                        
                        <div class="border-t border-white/20 pt-4 mb-6">
                            <h4 class="font-semibold mb-2 text-passion-yellow">Special Features:</h4>
                            <ul class="space-y-2 text-sm">
                                <li><i class="fas fa-trophy text-passion-yellow mr-2"></i>Dual Certification</li>
                                <li><i class="fas fa-microchip text-passion-yellow mr-2"></i>Sensor Integration (IMU)</li>
                                <li><i class="fas fa-images text-passion-yellow mr-2"></i>Image & Object Tracking</li>
                            </ul>
                        </div>
                        
                        <a href="#apply" class="block bg-passion-yellow text-gray-900 text-center py-3 rounded-xl font-bold hover:shadow-lg transition">
                            Start Building <i class="fas fa-arrow-right ml-2"></i>
                        </a>
                    </div>
                    
                    <!-- Royal Cyber Program -->
                    <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 card-hover relative overflow-hidden">
                        <div class="absolute top-0 right-0 bg-meta-cyan text-gray-900 px-4 py-1 rounded-bl-xl text-sm font-bold">
                            STIPEND OPPORTUNITY
                        </div>
                        <div class="mb-6">
                            <i class="fas fa-building text-5xl text-meta-cyan mb-4"></i>
                            <h3 class="text-2xl font-bold mb-2">Royal Cyber</h3>
                            <p class="text-gray-400 mb-4">VR App Development</p>
                        </div>
                        
                        <div class="space-y-3 mb-6">
                            <div class="flex items-center space-x-2">
                                <i class="fas fa-clock text-meta-cyan"></i>
                                <span><strong>Duration:</strong> ~4 Weeks (Intensive)</span>
                            </div>
                            <div class="flex items-center space-x-2">
                                <i class="fas fa-laptop text-meta-cyan"></i>
                                <span><strong>Mode:</strong> Hybrid / Online</span>
                            </div>
                            <div class="flex items-center space-x-2">
                                <i class="fas fa-gift text-meta-cyan"></i>
                                <span><strong>Cost:</strong> Free + $500 Stipend</span>
                            </div>
                        </div>
                        
                        <div class="border-t border-gray-700 pt-4 mb-6">
                            <h4 class="font-semibold mb-2 text-meta-cyan">VR Focus:</h4>
                            <ul class="space-y-2 text-sm text-gray-400">
                                <li><i class="fas fa-check text-meta-cyan mr-2"></i>Unity + Oculus Quest Dev</li>
                                <li><i class="fas fa-check text-meta-cyan mr-2"></i>VR Scripting & Physics</li>
                                <li><i class="fas fa-check text-meta-cyan mr-2"></i>Menus & UI Implementation</li>
                                <li><i class="fas fa-check text-meta-cyan mr-2"></i>Optimization & Testing</li>
                                <li><i class="fas fa-check text-meta-cyan mr-2"></i>VR Interaction Systems</li>
                            </ul>
                        </div>
                        
                        <div class="border-t border-gray-700 pt-4 mb-6">
                            <h4 class="font-semibold mb-2 text-meta-cyan">Perks & Outcome:</h4>
                            <ul class="space-y-2 text-sm text-gray-400">
                                <li><i class="fas fa-dollar-sign text-meta-cyan mr-2"></i>Stipend Opportunity</li>
                                <li><i class="fas fa-briefcase text-meta-cyan mr-2"></i>Real Company Experience</li>
                                <li><i class="fas fa-certificate text-meta-cyan mr-2"></i>Corporate Internship Cert</li>
                            </ul>
                        </div>
                        
                        <a href="#apply" class="block bg-gradient-to-r from-meta-cyan to-blue-600 text-center py-3 rounded-xl font-bold hover:shadow-lg transition">
                            Apply Now <i class="fas fa-arrow-right ml-2"></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Comparison Matrix -->
        <section id="comparison" class="py-20 bg-gray-800">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16">
                    <h2 class="text-4xl md:text-5xl font-bold mb-4">
                        <span class="text-vr-purple">Programs</span> at a Glance
                    </h2>
                    <p class="text-xl text-gray-400">Detailed side-by-side comparison</p>
                </div>
                
                <div class="overflow-x-auto">
                    <table class="w-full bg-gray-900 rounded-2xl overflow-hidden">
                        <thead class="bg-gradient-to-r from-vr-purple to-meta-cyan">
                            <tr>
                                <th class="px-6 py-4 text-left">Feature</th>
                                <th class="px-6 py-4 text-center">Internshala</th>
                                <th class="px-6 py-4 text-center">Pantech</th>
                                <th class="px-6 py-4 text-center">Royal Cyber</th>
                            </tr>
                        </thead>
                        <tbody class="divide-y divide-gray-800">
                            <tr class="hover:bg-gray-800/50 transition">
                                <td class="px-6 py-4 font-semibold">Duration</td>
                                <td class="px-6 py-4 text-center">~8 Weeks</td>
                                <td class="px-6 py-4 text-center">2 Months</td>
                                <td class="px-6 py-4 text-center">~4 Weeks</td>
                            </tr>
                            <tr class="hover:bg-gray-800/50 transition">
                                <td class="px-6 py-4 font-semibold">Mode</td>
                                <td class="px-6 py-4 text-center">Online (Self-paced) + 1:1 Support</td>
                                <td class="px-6 py-4 text-center">Online + Industry Mentoring</td>
                                <td class="px-6 py-4 text-center">Hybrid / Online + Company Internship</td>
                            </tr>
                            <tr class="hover:bg-gray-800/50 transition">
                                <td class="px-6 py-4 font-semibold">Pricing</td>
                                <td class="px-6 py-4 text-center text-ar-green font-bold">₹3,000 - 5,000</td>
                                <td class="px-6 py-4 text-center text-passion-yellow font-bold">₹800 - 2,500</td>
                                <td class="px-6 py-4 text-center text-meta-cyan font-bold">Free + $500 Stipend</td>
                            </tr>
                            <tr class="hover:bg-gray-800/50 transition">
                                <td class="px-6 py-4 font-semibold">Focus Areas</td>
                                <td class="px-6 py-4 text-center text-sm">C# Basics, Unity, AR/VR Intro</td>
                                <td class="px-6 py-4 text-center text-sm">Live Projects, ARCore, Hardware</td>
                                <td class="px-6 py-4 text-center text-sm">VR Dev, Oculus Quest, Deployment</td>
                            </tr>
                            <tr class="hover:bg-gray-800/50 transition">
                                <td class="px-6 py-4 font-semibold">Key Projects</td>
                                <td class="px-6 py-4 text-center text-sm">AR/VR Interactive Cube App</td>
                                <td class="px-6 py-4 text-center text-sm">8+ Live Projects (Tracking, IoT)</td>
                                <td class="px-6 py-4 text-center text-sm">Real-world VR Application</td>
                            </tr>
                            <tr class="hover:bg-gray-800/50 transition">
                                <td class="px-6 py-4 font-semibold">Certification</td>
                                <td class="px-6 py-4 text-center"><i class="fas fa-certificate text-ar-green"></i> Training Cert</td>
                                <td class="px-6 py-4 text-center"><i class="fas fa-certificate text-passion-yellow"></i><i class="fas fa-certificate text-passion-yellow ml-1"></i> Dual Certificate</td>
                                <td class="px-6 py-4 text-center"><i class="fas fa-certificate text-meta-cyan"></i> Internship Cert</td>
                            </tr>
                            <tr class="hover:bg-gray-800/50 transition">
                                <td class="px-6 py-4 font-semibold">Outcome</td>
                                <td class="px-6 py-4 text-center text-sm">Skills + Placement Assistance</td>
                                <td class="px-6 py-4 text-center text-sm">Portfolio + Hardware Skills</td>
                                <td class="px-6 py-4 text-center text-sm">Corporate Exp + Stipend</td>
                            </tr>
                            <tr class="hover:bg-gray-800/50 transition bg-vr-purple/10">
                                <td class="px-6 py-4 font-semibold">Ideal For</td>
                                <td class="px-6 py-4 text-center text-sm font-semibold">Beginners & Students</td>
                                <td class="px-6 py-4 text-center text-sm font-semibold">Portfolio Builders</td>
                                <td class="px-6 py-4 text-center text-sm font-semibold">Job Seekers</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- Visual Syllabus Roadmap -->
        <section id="syllabus" class="py-20 bg-gray-900">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16">
                    <h2 class="text-4xl md:text-5xl font-bold mb-4">
                        8-Week AR/VR <span class="text-meta-cyan">Progression Path</span>
                    </h2>
                    <p class="text-xl text-gray-400">From basic setup to advanced immersive development</p>
                </div>
                
                <!-- Roadmap Timeline -->
                <div class="relative">
                    <!-- Timeline Line -->
                    <div class="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-ar-green via-vr-purple to-meta-cyan"></div>
                    
                    <div class="space-y-12">
                        <!-- Phase 1: Weeks 1-2 -->
                        <div class="relative">
                            <div class="md:flex items-center">
                                <div class="md:w-1/2 md:pr-12">
                                    <div class="bg-gradient-to-br from-ar-green/20 to-emerald-900/20 border-2 border-ar-green rounded-2xl p-6 card-hover">
                                        <div class="flex items-center justify-between mb-4">
                                            <h3 class="text-2xl font-bold text-ar-green">Phase 1: Fundamentals</h3>
                                            <span class="bg-ar-green text-white px-3 py-1 rounded-full text-sm font-bold">25%</span>
                                        </div>
                                        <p class="text-gray-400 mb-4">Weeks 1-2 | Beginner Level</p>
                                        <ul class="space-y-2 text-sm">
                                            <li><i class="fas fa-check text-ar-green mr-2"></i>Intro to XR (AR/VR/MR) Theory</li>
                                            <li><i class="fas fa-check text-ar-green mr-2"></i>Unity Engine Installation</li>
                                            <li><i class="fas fa-check text-ar-green mr-2"></i>C# Scripting Basics (Variables, Loops)</li>
                                            <li><i class="fas fa-check text-ar-green mr-2"></i>3D Coordinate Systems</li>
                                            <li><i class="fas fa-check text-ar-green mr-2"></i>First "Hello World" Scene</li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="hidden md:flex md:w-1/2 md:pl-12 justify-center">
                                    <i class="fas fa-code text-8xl text-ar-green opacity-50"></i>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Phase 2: Weeks 3-4 -->
                        <div class="relative">
                            <div class="md:flex items-center flex-row-reverse">
                                <div class="md:w-1/2 md:pl-12">
                                    <div class="bg-gradient-to-br from-yellow-600/20 to-orange-900/20 border-2 border-passion-yellow rounded-2xl p-6 card-hover">
                                        <div class="flex items-center justify-between mb-4">
                                            <h3 class="text-2xl font-bold text-passion-yellow">Phase 2: Unity & Tools</h3>
                                            <span class="bg-passion-yellow text-gray-900 px-3 py-1 rounded-full text-sm font-bold">50%</span>
                                        </div>
                                        <p class="text-gray-400 mb-4">Weeks 3-4 | Intermediate Level</p>
                                        <ul class="space-y-2 text-sm">
                                            <li><i class="fas fa-check text-passion-yellow mr-2"></i>Scene Management & UI Canvas</li>
                                            <li><i class="fas fa-check text-passion-yellow mr-2"></i>Physics (Rigidbodies) & Colliders</li>
                                            <li><i class="fas fa-check text-passion-yellow mr-2"></i>Lighting & Materials</li>
                                            <li><i class="fas fa-check text-passion-yellow mr-2"></i>Importing 3D Models (FBX/OBJ)</li>
                                            <li><i class="fas fa-check text-passion-yellow mr-2"></i>Animation Controllers</li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="hidden md:flex md:w-1/2 md:pr-12 justify-center">
                                    <i class="fas fa-cube text-8xl text-passion-yellow opacity-50"></i>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Phase 3: Weeks 5-6 -->
                        <div class="relative">
                            <div class="md:flex items-center">
                                <div class="md:w-1/2 md:pr-12">
                                    <div class="bg-gradient-to-br from-vr-purple/20 to-purple-900/20 border-2 border-vr-purple rounded-2xl p-6 card-hover">
                                        <div class="flex items-center justify-between mb-4">
                                            <h3 class="text-2xl font-bold text-vr-purple">Phase 3: AR Development</h3>
                                            <span class="bg-vr-purple text-white px-3 py-1 rounded-full text-sm font-bold">75%</span>
                                        </div>
                                        <p class="text-gray-400 mb-4">Weeks 5-6 | Advanced Level</p>
                                        <ul class="space-y-2 text-sm">
                                            <li><i class="fas fa-check text-vr-purple mr-2"></i>ARCore/ARKit SDK Setup</li>
                                            <li><i class="fas fa-check text-vr-purple mr-2"></i>Image & Object Tracking</li>
                                            <li><i class="fas fa-check text-vr-purple mr-2"></i>Plane Detection & Raycasting</li>
                                            <li><i class="fas fa-check text-vr-purple mr-2"></i>Vuforia Implementation</li>
                                            <li><i class="fas fa-check text-vr-purple mr-2"></i>Light Estimation & Anchors</li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="hidden md:flex md:w-1/2 md:pl-12 justify-center">
                                    <i class="fas fa-mobile-alt text-8xl text-vr-purple opacity-50"></i>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Phase 4: Weeks 7-8 -->
                        <div class="relative">
                            <div class="md:flex items-center flex-row-reverse">
                                <div class="md:w-1/2 md:pl-12">
                                    <div class="bg-gradient-to-br from-meta-cyan/20 to-blue-900/20 border-2 border-meta-cyan rounded-2xl p-6 card-hover">
                                        <div class="flex items-center justify-between mb-4">
                                            <h3 class="text-2xl font-bold text-meta-cyan">Phase 4: VR Development</h3>
                                            <span class="bg-meta-cyan text-gray-900 px-3 py-1 rounded-full text-sm font-bold">100%</span>
                                        </div>
                                        <p class="text-gray-400 mb-4">Weeks 7-8 | Expert Level</p>
                                        <ul class="space-y-2 text-sm">
                                            <li><i class="fas fa-check text-meta-cyan mr-2"></i>VR Camera Rig & Locomotion</li>
                                            <li><i class="fas fa-check text-meta-cyan mr-2"></i>Hand Tracking & Controllers</li>
                                            <li><i class="fas fa-check text-meta-cyan mr-2"></i>Interaction Systems (Grab/Throw)</li>
                                            <li><i class="fas fa-check text-meta-cyan mr-2"></i>Spatial Audio & Haptics</li>
                                            <li><i class="fas fa-check text-meta-cyan mr-2"></i>Build & Deploy to Headset</li>
                                        </ul>
                                    </div>
                                </div>
                                <div class="hidden md:flex md:w-1/2 md:pr-12 justify-center">
                                    <i class="fas fa-vr-cardboard text-8xl text-meta-cyan opacity-50"></i>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Tech Stack Section -->
        <section class="py-20 bg-gray-800">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16">
                    <h2 class="text-4xl md:text-5xl font-bold mb-4">
                        Tools & <span class="text-vr-purple">Technologies</span>
                    </h2>
                    <p class="text-xl text-gray-400">Master the industry-standard software and frameworks</p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-8">
                    <!-- Unity 3D -->
                    <div class="bg-gray-900 rounded-2xl p-8 border border-gray-700 card-hover text-center">
                        <i class="fas fa-cube text-6xl text-white mb-4"></i>
                        <h3 class="text-2xl font-bold mb-4">Unity 3D Engine</h3>
                        <p class="text-gray-400">The world's leading real-time 3D development platform. Master scene management, physics, and component-based architecture.</p>
                    </div>
                    
                    <!-- C# Scripting -->
                    <div class="bg-gray-900 rounded-2xl p-8 border border-gray-700 card-hover text-center">
                        <i class="fas fa-code text-6xl text-ar-green mb-4"></i>
                        <h3 class="text-2xl font-bold mb-4">C# Scripting</h3>
                        <p class="text-gray-400">Primary language for Unity. Learn variables, loops, OOP, and event-driven logic to bring 3D worlds to life.</p>
                    </div>
                    
                    <!-- AR Toolkits -->
                    <div class="bg-gray-900 rounded-2xl p-8 border border-gray-700 card-hover text-center">
                        <i class="fas fa-mobile-alt text-6xl text-vr-purple mb-4"></i>
                        <h3 class="text-2xl font-bold mb-4">AR Toolkits</h3>
                        <p class="text-gray-400">Hands-on with Vuforia, ARCore, and ARKit. Master image targets, plane detection, and placing virtual objects.</p>
                    </div>
                    
                    <!-- XR Devices -->
                    <div class="bg-gray-900 rounded-2xl p-8 border border-gray-700 card-hover text-center">
                        <i class="fas fa-vr-cardboard text-6xl text-meta-cyan mb-4"></i>
                        <h3 class="text-2xl font-bold mb-4">XR Devices</h3>
                        <p class="text-gray-400">Deploy to actual hardware. Focus on Android for mobile AR and Oculus Quest/Pico for VR experiences.</p>
                    </div>
                    
                    <!-- 3D Asset Pipeline -->
                    <div class="bg-gray-900 rounded-2xl p-8 border border-gray-700 card-hover text-center">
                        <i class="fas fa-cube text-6xl text-passion-yellow mb-4"></i>
                        <h3 class="text-2xl font-bold mb-4">3D Asset Pipeline</h3>
                        <p class="text-gray-400">Workflow from Blender, 3ds Max, or SketchUp into Unity. Learn formats, textures, and optimization.</p>
                    </div>
                    
                    <!-- Version Control -->
                    <div class="bg-gray-900 rounded-2xl p-8 border border-gray-700 card-hover text-center">
                        <i class="fab fa-github text-6xl text-white mb-4"></i>
                        <h3 class="text-2xl font-bold mb-4">Version Control</h3>
                        <p class="text-gray-400">Essential for teamwork. Use Git & GitHub to manage versions, collaborate, and build your portfolio.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Success Stories / Testimonials -->
        <section id="testimonials" class="py-20 bg-gray-900">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16">
                    <h2 class="text-4xl md:text-5xl font-bold mb-4">
                        <span class="text-meta-cyan">Success</span> Stories
                    </h2>
                    <p class="text-xl text-gray-400">Hear from graduates who transformed their careers</p>
                </div>
                
                <div class="grid md:grid-cols-3 gap-8 mb-12">
                    <!-- Testimonial 1 -->
                    <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 card-hover">
                        <div class="flex items-center mb-4">
                            <div class="w-16 h-16 bg-gradient-to-br from-ar-green to-emerald-600 rounded-full flex items-center justify-center text-2xl font-bold mr-4">
                                RS
                            </div>
                            <div>
                                <h4 class="font-bold text-lg">Rahul Sharma</h4>
                                <p class="text-sm text-gray-400">Junior Unity Developer</p>
                            </div>
                        </div>
                        <div class="flex mb-4">
                            <i class="fas fa-star text-passion-yellow"></i>
                            <i class="fas fa-star text-passion-yellow"></i>
                            <i class="fas fa-star text-passion-yellow"></i>
                            <i class="fas fa-star text-passion-yellow"></i>
                            <i class="fas fa-star text-passion-yellow"></i>
                        </div>
                        <p class="text-gray-400 mb-4 italic">"I started with zero knowledge of C#. The structured 8-week path took me from basic syntax to building a fully functional AR Menu. The 1:1 doubt support was a lifesaver!"</p>
                        <div class="bg-ar-green/20 border border-ar-green rounded-lg px-4 py-2 text-sm">
                            <strong>Program:</strong> Internshala Trainings<br>
                            <strong>Placed at:</strong> TechMahindra
                        </div>
                    </div>
                    
                    <!-- Testimonial 2 -->
                    <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 card-hover">
                        <div class="flex items-center mb-4">
                            <div class="w-16 h-16 bg-gradient-to-br from-vr-purple to-purple-600 rounded-full flex items-center justify-center text-2xl font-bold mr-4">
                                AM
                            </div>
                            <div>
                                <h4 class="font-bold text-lg">Ananya Mishra</h4>
                                <p class="text-sm text-gray-400">XR Solutions Engineer</p>
                            </div>
                        </div>
                        <div class="flex mb-4">
                            <i class="fas fa-star text-passion-yellow"></i>
                            <i class="fas fa-star text-passion-yellow"></i>
                            <i class="fas fa-star text-passion-yellow"></i>
                            <i class="fas fa-star text-passion-yellow"></i>
                            <i class="far fa-star text-passion-yellow"></i>
                        </div>
                        <p class="text-gray-400 mb-4 italic">"The sheer volume of live projects is what sets this apart. Integrating Arduino sensors with Unity for an Industrial IoT project gave me a portfolio that impressed interviewers."</p>
                        <div class="bg-vr-purple/20 border border-vr-purple rounded-lg px-4 py-2 text-sm">
                            <strong>Program:</strong> Pantech eLearning<br>
                            <strong>Outcome:</strong> Launched Freelance Agency
                        </div>
                    </div>
                    
                    <!-- Testimonial 3 -->
                    <div class="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700 card-hover">
                        <div class="flex items-center mb-4">
                            <div class="w-16 h-16 bg-gradient-to-br from-meta-cyan to-blue-600 rounded-full flex items-center justify-center text-2xl font-bold mr-4">
                                DK
                            </div>
                            <div>
                                <h4 class="font-bold text-lg">David Kumar</h4>
                                <p class="text-sm text-gray-400">VR Content Specialist</p>
                            </div>
                        </div>
                        <div class="flex mb-4">
                            <i class="fas fa-star text-passion-yellow"></i>
                            <i class="fas fa-star text-passion-yellow"></i>
                            <i class="fas fa-star text-passion-yellow"></i>
                            <i class="fas fa-star text-passion-yellow"></i>
                            <i class="fas fa-star text-passion-yellow"></i>
                        </div>
                        <p class="text-gray-400 mb-4 italic">"This wasn't just a course; it was real work. The intensive 4-week sprint on Oculus Quest development taught me optimization tricks you don't find in tutorials."</p>
                        <div class="bg-meta-cyan/20 border border-meta-cyan rounded-lg px-4 py-2 text-sm">
                            <strong>Program:</strong> Royal Cyber Internship<br>
                            <strong>Outcome:</strong> Hired Full-time
                        </div>
                    </div>
                </div>
                
                <!-- Stats Bar -->
                <div class="grid md:grid-cols-4 gap-6">
                    <div class="bg-gradient-to-br from-ar-green/20 to-emerald-900/20 border border-ar-green rounded-xl p-6 text-center">
                        <div class="text-4xl font-bold text-ar-green mb-2">85%</div>
                        <div class="text-sm text-gray-400">Placement Rate</div>
                    </div>
                    <div class="bg-gradient-to-br from-vr-purple/20 to-purple-900/20 border border-vr-purple rounded-xl p-6 text-center">
                        <div class="text-4xl font-bold text-vr-purple mb-2">1200+</div>
                        <div class="text-sm text-gray-400">Projects Built</div>
                    </div>
                    <div class="bg-gradient-to-br from-meta-cyan/20 to-blue-900/20 border border-meta-cyan rounded-xl p-6 text-center">
                        <div class="text-4xl font-bold text-meta-cyan mb-2">50+</div>
                        <div class="text-sm text-gray-400">Hiring Partners</div>
                    </div>
                    <div class="bg-gradient-to-br from-passion-yellow/20 to-orange-900/20 border border-passion-yellow rounded-xl p-6 text-center">
                        <div class="text-4xl font-bold text-passion-yellow mb-2">4.8/5.0</div>
                        <div class="text-sm text-gray-400">Verified Reviews</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Certification Section -->
        <section class="py-20 bg-gray-800">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16">
                    <h2 class="text-4xl md:text-5xl font-bold mb-4">
                        Certification & <span class="text-vr-purple">Career Outcomes</span>
                    </h2>
                    <p class="text-xl text-gray-400">Validate your skills with industry-recognized credentials</p>
                </div>
                
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <!-- Certificate Preview -->
                    <div>
                        <div class="bg-gradient-to-br from-white to-gray-200 rounded-2xl p-8 text-gray-900 shadow-2xl">
                            <div class="text-center mb-6">
                                <div class="text-vr-purple text-5xl mb-4">
                                    <i class="fas fa-certificate"></i>
                                </div>
                                <div class="border-b-4 border-vr-purple pb-4 mb-4">
                                    <h3 class="text-3xl font-bold">CERTIFICATE OF COMPLETION</h3>
                                </div>
                                <p class="text-xl mb-4">Awarded to</p>
                                <h4 class="text-3xl font-bold mb-6">[Learner Name]</h4>
                                <p class="text-lg mb-8">For successfully completing the<br><strong>AR/VR Development Track</strong></p>
                            </div>
                            <div class="flex justify-between text-sm border-t-2 border-gray-300 pt-4">
                                <div>
                                    <p class="font-bold">PROGRAM DIRECTOR</p>
                                </div>
                                <div>
                                    <p class="font-bold">LEAD INSTRUCTOR</p>
                                </div>
                                <div class="bg-ar-green text-white px-3 py-1 rounded-full font-bold">
                                    VERIFIED
                                </div>
                            </div>
                        </div>
                        <div class="mt-6 flex flex-wrap justify-center gap-4">
                            <div class="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm">
                                <i class="fas fa-share-alt text-meta-cyan mr-2"></i>Shareable
                            </div>
                            <div class="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm">
                                <i class="fas fa-id-card text-vr-purple mr-2"></i>Unique ID
                            </div>
                            <div class="bg-gray-900 border border-gray-700 rounded-lg px-4 py-2 text-sm">
                                <i class="fas fa-check-circle text-ar-green mr-2"></i>Instant Verification
                            </div>
                        </div>
                    </div>
                    
                    <!-- Career Paths -->
                    <div>
                        <h3 class="text-3xl font-bold mb-8">Target Career Paths</h3>
                        <div class="space-y-4">
                            <div class="bg-gray-900 rounded-xl p-6 border border-gray-700 flex items-center space-x-4">
                                <i class="fas fa-code text-3xl text-vr-purple"></i>
                                <div>
                                    <h4 class="font-bold text-lg">AR/VR Developer</h4>
                                    <p class="text-sm text-gray-400">Core Engine Programming</p>
                                </div>
                            </div>
                            <div class="bg-gray-900 rounded-xl p-6 border border-gray-700 flex items-center space-x-4">
                                <i class="fas fa-cube text-3xl text-ar-green"></i>
                                <div>
                                    <h4 class="font-bold text-lg">Unity Developer</h4>
                                    <p class="text-sm text-gray-400">Game & App Logic</p>
                                </div>
                            </div>
                            <div class="bg-gray-900 rounded-xl p-6 border border-gray-700 flex items-center space-x-4">
                                <i class="fas fa-paint-brush text-3xl text-passion-yellow"></i>
                                <div>
                                    <h4 class="font-bold text-lg">XR Designer</h4>
                                    <p class="text-sm text-gray-400">Spatial UI/UX</p>
                                </div>
                            </div>
                            <div class="bg-gray-900 rounded-xl p-6 border border-gray-700 flex items-center space-x-4">
                                <i class="fas fa-globe text-3xl text-meta-cyan"></i>
                                <div>
                                    <h4 class="font-bold text-lg">Metaverse Creator</h4>
                                    <p class="text-sm text-gray-400">Virtual Worlds</p>
                                </div>
                            </div>
                        </div>
                        
                        <div class="mt-8 bg-vr-purple/20 border border-vr-purple rounded-xl p-6">
                            <h4 class="font-bold text-lg mb-4">Career Support Included:</h4>
                            <ul class="space-y-2 text-sm">
                                <li><i class="fas fa-check text-vr-purple mr-2"></i>Portfolio Construction on GitHub/Behance</li>
                                <li><i class="fas fa-check text-vr-purple mr-2"></i>Resume & Profile Review for XR Keywords</li>
                                <li><i class="fas fa-check text-vr-purple mr-2"></i>Placement Assistance & Hiring Partner Network</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Decision Guide / How to Choose -->
        <section class="py-20 bg-gray-900">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16">
                    <h2 class="text-4xl md:text-5xl font-bold mb-4">
                        How to <span class="text-meta-cyan">Choose</span> the Right Course
                    </h2>
                    <p class="text-xl text-gray-400">Align your learning path with your career goals</p>
                </div>
                
                <div class="grid md:grid-cols-2 gap-12">
                    <!-- Evaluation Criteria -->
                    <div>
                        <h3 class="text-2xl font-bold mb-6">5 Key Evaluation Criteria</h3>
                        <div class="space-y-4">
                            <div class="bg-gray-800 rounded-xl p-6 border border-gray-700">
                                <div class="flex items-start space-x-4">
                                    <div class="bg-ar-green rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">1</div>
                                    <div>
                                        <h4 class="font-bold mb-2">Structured Syllabus</h4>
                                        <p class="text-sm text-gray-400">Look for clear week-by-week topic progression from basics to advanced.</p>
                                    </div>
                                </div>
                            </div>
                            <div class="bg-gray-800 rounded-xl p-6 border border-gray-700">
                                <div class="flex items-start space-x-4">
                                    <div class="bg-vr-purple rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">2</div>
                                    <div>
                                        <h4 class="font-bold mb-2">Hands-on Projects</h4>
                                        <p class="text-sm text-gray-400">Ensure you build real AR/VR apps, not just watch theory videos.</p>
                                    </div>
                                </div>
                            </div>
                            <div class="bg-gray-800 rounded-xl p-6 border border-gray-700">
                                <div class="flex items-start space-x-4">
                                    <div class="bg-meta-cyan rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">3</div>
                                    <div>
                                        <h4 class="font-bold mb-2">Mentorship & Support</h4>
                                        <p class="text-sm text-gray-400">Access to experts for 1:1 doubt solving is crucial for coding hurdles.</p>
                                    </div>
                                </div>
                            </div>
                            <div class="bg-gray-800 rounded-xl p-6 border border-gray-700">
                                <div class="flex items-start space-x-4">
                                    <div class="bg-passion-yellow text-gray-900 rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">4</div>
                                    <div>
                                        <h4 class="font-bold mb-2">Verified Certification</h4>
                                        <p class="text-sm text-gray-400">A credible certificate validates your skills on LinkedIn and resumes.</p>
                                    </div>
                                </div>
                            </div>
                            <div class="bg-gray-800 rounded-xl p-6 border border-gray-700">
                                <div class="flex items-start space-x-4">
                                    <div class="bg-pink-500 rounded-full w-10 h-10 flex items-center justify-center font-bold flex-shrink-0">5</div>
                                    <div>
                                        <h4 class="font-bold mb-2">Career Assistance</h4>
                                        <p class="text-sm text-gray-400">Placement guidance or internship leads can fast-track your job search.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Quick Selection Guide -->
                    <div>
                        <h3 class="text-2xl font-bold mb-6">Quick Selection Guide</h3>
                        <div class="space-y-6">
                            <!-- Internshala -->
                            <div class="bg-gradient-to-br from-ar-green/20 to-emerald-900/20 border-2 border-ar-green rounded-xl p-6">
                                <div class="flex items-center justify-between mb-4">
                                    <h4 class="text-xl font-bold text-ar-green">Structured Learning + Job Support</h4>
                                    <span class="bg-ar-green text-white px-3 py-1 rounded-full text-xs font-bold">BEGINNER FRIENDLY</span>
                                </div>
                                <p class="text-sm text-gray-400 mb-4">Best for those starting from scratch who need a guided path.</p>
                                <div class="bg-ar-green/20 rounded-lg p-4 text-center">
                                    <p class="font-bold">Choose: Internshala Trainings</p>
                                </div>
                            </div>
                            
                            <!-- Pantech -->
                            <div class="bg-gradient-to-br from-vr-purple/20 to-purple-900/20 border-2 border-vr-purple rounded-xl p-6">
                                <div class="flex items-center justify-between mb-4">
                                    <h4 class="text-xl font-bold text-vr-purple">Portfolio-Heavy & Hardware</h4>
                                    <span class="bg-vr-purple text-white px-3 py-1 rounded-full text-xs font-bold">PROJECT FOCUS</span>
                                </div>
                                <p class="text-sm text-gray-400 mb-4">Ideal for building a robust portfolio with sensor/hardware integration.</p>
                                <div class="bg-vr-purple/20 rounded-lg p-4 text-center">
                                    <p class="font-bold">Choose: Pantech eLearning</p>
                                </div>
                            </div>
                            
                            <!-- Royal Cyber -->
                            <div class="bg-gradient-to-br from-meta-cyan/20 to-blue-900/20 border-2 border-meta-cyan rounded-xl p-6">
                                <div class="flex items-center justify-between mb-4">
                                    <h4 class="text-xl font-bold text-meta-cyan">Corporate Experience (VR)</h4>
                                    <span class="bg-meta-cyan text-gray-900 px-3 py-1 rounded-full text-xs font-bold">INTERNSHIP</span>
                                </div>
                                <p class="text-sm text-gray-400 mb-4">Perfect for experiencing real company workflow with stipend potential.</p>
                                <div class="bg-meta-cyan/20 rounded-lg p-4 text-center">
                                    <p class="font-bold">Choose: Royal Cyber</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section id="apply" class="py-20 meta-gradient relative overflow-hidden">
            <div class="absolute inset-0 opacity-10">
                <div class="absolute top-20 left-10 w-72 h-72 bg-vr-purple rounded-full blur-3xl float-animation"></div>
                <div class="absolute bottom-20 right-10 w-96 h-96 bg-meta-cyan rounded-full blur-3xl float-animation" style="animation-delay: 1.5s;"></div>
            </div>
            
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <h2 class="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                    Ready to shape the<br>
                    <span class="bg-gradient-to-r from-meta-cyan via-vr-purple to-pink-500 bg-clip-text text-transparent">
                        future of Reality?
                    </span>
                </h2>
                <p class="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
                    Join our next cohort and start building your AR/VR career today.
                </p>
                
                <div class="flex flex-wrap justify-center gap-4 mb-12">
                    <a href="https://wa.me/919137361474?text=I%20want%20to%20enroll%20in%20AR/VR%20Training" 
                       class="bg-gradient-to-r from-ar-green to-emerald-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition pulse-glow inline-flex items-center">
                        <i class="fab fa-whatsapp text-2xl mr-3"></i>
                        Apply for Next Cohort
                    </a>
                    <a href="tel:+919137361474" 
                       class="bg-white/10 backdrop-blur-sm border border-white/30 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition inline-flex items-center">
                        <i class="fas fa-phone text-meta-cyan mr-3"></i>
                        Call Us Now
                    </a>
                </div>
            </div>
        </section>

        <!-- Footer / Contact -->
        <footer id="contact" class="bg-passion-dark py-12 border-t border-gray-800">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid md:grid-cols-4 gap-8 mb-8">
                    <!-- Brand -->
                    <div>
                        <div class="flex items-center space-x-3 mb-4">
                            <i class="fas fa-vr-cardboard text-3xl text-vr-purple"></i>
                            <span class="text-xl font-bold">PassionBots XR</span>
                        </div>
                        <p class="text-gray-400 text-sm">Your gateway to the metaverse. Master AR/VR development with industry-leading training programs.</p>
                    </div>
                    
                    <!-- Quick Links -->
                    <div>
                        <h4 class="font-bold mb-4">Quick Links</h4>
                        <ul class="space-y-2 text-sm text-gray-400">
                            <li><a href="#programs" class="hover:text-meta-cyan transition">Programs</a></li>
                            <li><a href="#comparison" class="hover:text-meta-cyan transition">Comparison</a></li>
                            <li><a href="#syllabus" class="hover:text-meta-cyan transition">Syllabus</a></li>
                            <li><a href="#testimonials" class="hover:text-meta-cyan transition">Success Stories</a></li>
                        </ul>
                    </div>
                    
                    <!-- Contact Info -->
                    <div>
                        <h4 class="font-bold mb-4">Contact Us</h4>
                        <ul class="space-y-3 text-sm text-gray-400">
                            <li class="flex items-center space-x-2">
                                <i class="fas fa-phone text-meta-cyan"></i>
                                <a href="tel:+919137361474" class="hover:text-meta-cyan transition">+91 9137361474</a>
                            </li>
                            <li class="flex items-center space-x-2">
                                <i class="fas fa-envelope text-meta-cyan"></i>
                                <a href="mailto:sales@passionbots.in" class="hover:text-meta-cyan transition">sales@passionbots.in</a>
                            </li>
                            <li class="flex items-center space-x-2">
                                <i class="fas fa-globe text-meta-cyan"></i>
                                <a href="https://passionbots.in" target="_blank" class="hover:text-meta-cyan transition">passionbots.in</a>
                            </li>
                        </ul>
                    </div>
                    
                    <!-- Locations -->
                    <div>
                        <h4 class="font-bold mb-4">Locations</h4>
                        <ul class="space-y-2 text-sm text-gray-400">
                            <li><i class="fas fa-map-marker-alt text-meta-cyan mr-2"></i>Mumbai</li>
                            <li><i class="fas fa-map-marker-alt text-meta-cyan mr-2"></i>Bangalore</li>
                            <li><i class="fas fa-map-marker-alt text-meta-cyan mr-2"></i>Hyderabad</li>
                            <li><i class="fas fa-map-marker-alt text-meta-cyan mr-2"></i>Pune</li>
                        </ul>
                    </div>
                </div>
                
                <!-- Bottom Bar -->
                <div class="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p class="text-gray-500 text-sm mb-4 md:mb-0">© 2025 PassionBots. All rights reserved.</p>
                    <div class="flex space-x-4">
                        <a href="#" class="text-gray-400 hover:text-meta-cyan transition"><i class="fab fa-facebook text-xl"></i></a>
                        <a href="#" class="text-gray-400 hover:text-meta-cyan transition"><i class="fab fa-twitter text-xl"></i></a>
                        <a href="#" class="text-gray-400 hover:text-meta-cyan transition"><i class="fab fa-linkedin text-xl"></i></a>
                        <a href="#" class="text-gray-400 hover:text-meta-cyan transition"><i class="fab fa-instagram text-xl"></i></a>
                        <a href="#" class="text-gray-400 hover:text-meta-cyan transition"><i class="fab fa-youtube text-xl"></i></a>
                    </div>
                </div>
            </div>
        </footer>

        <!-- Smooth Scroll Script -->
        <script>
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                });
            });
        </script>
    </body>
    </html>
  `)
})

// ISRO × PassionBots Certificate Program
app.get('/isro-program', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>ISRO × PassionBots | 2-Month Space Technology & Robotics Program</title>
        <meta name="description" content="Official ISRO collaboration program - 8-week certificate course in Space Technology, Robotics & Rocketry. Hybrid learning with hands-on projects.">
        
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script>
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'passion-dark': '#0a0e27',
                  'passion-yellow': '#ffd700',
                  'isro-blue': '#0d47a1',
                  'isro-orange': '#ff6600'
                }
              }
            }
          }
        </script>
        <style>
          .isro-bg {
            background: linear-gradient(135deg, #0a0e27 0%, #000000 100%);
          }
          .loader {
            width: 50px;
            height: 50px;
            border: 5px solid #ff6600;
            border-top-color: transparent;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            margin: 0 auto;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        </style>
    </head>
    <body class="bg-white">
        <!-- Navigation -->
        <nav class="bg-white border-b-4 border-isro-orange fixed w-full top-0 z-50 shadow-lg">
            <div class="container mx-auto px-6 py-4">
                <div class="flex items-center justify-between">
                    <a href="/" class="text-2xl font-black">
                        <span class="text-isro-blue">Passion</span><span class="text-isro-orange">Bots</span>
                    </a>
                    <a href="/" class="text-gray-700 hover:text-isro-orange transition-colors font-semibold">
                        <i class="fas fa-arrow-left mr-2"></i>Back to Home
                    </a>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-isro-blue via-blue-900 to-black pt-20">
            
            <div class="container mx-auto px-4 py-20 relative z-10">
                <div class="max-w-7xl mx-auto">
                    <!-- Logo -->
                    <div class="text-center mb-12 animate-fade-in">
                        <div class="flex items-center justify-center gap-4 mb-6">
                            <div class="bg-white p-4 rounded-lg shadow-xl">
                                <img src="https://www.isro.gov.in/media_isro/image/index/ISRO_Logo.png" alt="ISRO" class="h-16 w-auto" onerror="this.onerror=null; this.src='https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Indian_Space_Research_Organisation_Logo.svg/200px-Indian_Space_Research_Organisation_Logo.svg.png'">
                            </div>
                            <div class="text-2xl text-isro-orange font-black">×</div>
                            <div class="text-4xl font-black">
                                <span class="text-isro-orange">Passion</span><span class="text-white">Bots</span>
                            </div>
                        </div>
                        <div class="w-32 h-1 bg-isro-orange mx-auto"></div>
                    </div>
                    
                    <!-- Main Content -->
                    <div class="grid lg:grid-cols-2 gap-16 items-center">
                        <!-- Left Column: Text -->
                        <div class="text-white space-y-8">
                            <div class="inline-flex items-center bg-isro-orange/10 border-2 border-isro-orange px-6 py-3 rounded-full text-isro-orange font-bold text-sm uppercase tracking-wide">
                                <i class="fas fa-rocket mr-2"></i>Batch Starts 10th January
                            </div>
                            
                            <h2 class="text-4xl sm:text-5xl md:text-6xl font-black leading-tight">
                                🚀 ISRO Space Technology<br/>
                                <span class="text-isro-orange">2-Month Certification Program</span>
                            </h2>
                            
                            <p class="text-lg md:text-xl text-gray-300 font-light leading-relaxed">
                                8-Week Intensive Program | Live Sessions with ISRO Scientists | Hardware Kits | Build & Launch Your Own Rocket
                            </p>
                            
                            <!-- Key Highlights Grid -->
                            <div class="grid grid-cols-2 gap-4 py-8">
                                <div class="bg-gray-900 border-2 border-isro-orange/20 p-6 rounded-xl hover:border-isro-orange transition-all duration-300 group">
                                    <i class="fas fa-certificate text-isro-orange text-4xl mb-4 group-hover:scale-110 transition-transform"></i>
                                    <div class="font-black text-3xl text-white mb-1">ISRO</div>
                                    <div class="text-sm text-gray-400 uppercase tracking-wide">Joint Certificate</div>
                                </div>
                                
                                <div class="bg-gray-900 border-2 border-isro-orange/20 p-6 rounded-xl hover:border-isro-orange transition-all duration-300 group">
                                    <i class="fas fa-rocket text-isro-orange text-4xl mb-4 group-hover:scale-110 transition-transform"></i>
                                    <div class="font-black text-3xl text-white mb-1">Rocket</div>
                                    <div class="text-sm text-gray-400 uppercase tracking-wide">Build & Launch</div>
                                </div>
                                
                                <div class="bg-gray-900 border-2 border-isro-orange/20 p-6 rounded-xl hover:border-isro-orange transition-all duration-300 group">
                                    <i class="fas fa-robot text-isro-orange text-4xl mb-4 group-hover:scale-110 transition-transform"></i>
                                    <div class="font-black text-3xl text-white mb-1">Robotics</div>
                                    <div class="text-sm text-gray-400 uppercase tracking-wide">Space Tech Kit</div>
                                </div>
                                
                                <div class="bg-gray-900 border-2 border-isro-orange/20 p-6 rounded-xl hover:border-isro-orange transition-all duration-300 group">
                                    <i class="fas fa-user-astronaut text-isro-orange text-4xl mb-4 group-hover:scale-110 transition-transform"></i>
                                    <div class="font-black text-3xl text-white mb-1">Expert</div>
                                    <div class="text-sm text-gray-400 uppercase tracking-wide">ISRO Mentors</div>
                                </div>
                            </div>
                            
                            <!-- CTA Buttons -->
                            <div class="flex flex-col sm:flex-row gap-4 pt-4">
                                <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20enroll%20in%20the%20ISRO%20Program.%20Please%20share%20details!" 
                                   target="_blank"
                                   class="group relative bg-isro-orange hover:bg-orange-600 text-white font-black py-5 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-isro-orange/50 text-center">
                                    <span class="relative z-10 flex items-center justify-center">
                                        <i class="fab fa-whatsapp mr-3"></i>ENROLL NOW
                                    </span>
                                </a>
                                <a href="#curriculum" class="bg-transparent border-2 border-isro-orange text-isro-orange hover:bg-isro-orange hover:text-white font-black py-5 px-10 rounded-full text-lg transition-all duration-300 text-center">
                                    <i class="fas fa-book-open mr-3"></i>VIEW CURRICULUM
                                </a>
                            </div>
                        </div>
                        
                        <!-- Right Column: Real Rocket Launch Photo (4K Quality) -->
                        <div class="relative">
                            <div class="relative z-10 rounded-2xl overflow-hidden border-4 border-isro-orange shadow-2xl shadow-isro-orange/30 bg-black">
                                <!-- Real Rocket Launch Photo - High Resolution -->
                                <img src="https://sspark.genspark.ai/cfimages?u1=nnWWSZcWx5OrSakTksK2zNlMdpmr%2BgOhjttCLqpS04D%2FcPVqg7UXjTq2AR04jHxNDqHOSi3qb8csuogIeW1KHKA9LrPHju4%3D&u2=7UWY2F7FUvfqw%2BSd&width=2560" 
                                     alt="Real Rocket Launch - 4K Quality" 
                                     class="w-full h-auto object-cover"
                                     loading="lazy" />
                            </div>
                            
                            <!-- Floating Badge -->
                            <div class="absolute -top-6 -left-6 bg-black border-3 border-isro-orange text-isro-orange px-8 py-4 rounded-2xl font-black shadow-2xl animate-float transform rotate-3 z-20">
                                <div class="text-2xl">LIMITED</div>
                                <div class="text-sm uppercase tracking-wide">Seats</div>
                            </div>
                            
                            <!-- Stats Badge -->
                            <div class="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-2xl z-20">
                                <div class="text-center">
                                    <div class="text-4xl font-black text-isro-orange">₹7,999</div>
                                    <div class="text-sm text-gray-600 font-bold">Starting From</div>
                                </div>
                            </div>
                        </div>
                        
                        <!-- Float Animation Style -->
                        <style>
                            @keyframes float {
                                0%, 100% { transform: translateY(0px) rotate(3deg); }
                                50% { transform: translateY(-10px) rotate(3deg); }
                            }
                            
                            .animate-float {
                                animation: float 3s ease-in-out infinite;
                            }
                        </style>
                    </div>
                </div>
            </div>
            
            <!-- Scroll Indicator -->
            <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <a href="#universities" class="text-isro-orange hover:text-white transition-colors">
                    <i class="fas fa-chevron-down text-4xl"></i>
                </a>
            </div>
        </section>

        <!-- Quick Stats Bar -->
        <section class="bg-black border-y-2 border-isro-orange/20 py-8">
            <div class="container mx-auto px-6">
                <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    <div>
                        <div class="text-4xl font-black text-isro-orange mb-2">8 Weeks</div>
                        <div class="text-gray-400 text-sm uppercase">Program Duration</div>
                    </div>
                    <div>
                        <div class="text-4xl font-black text-isro-orange mb-2">60-70 Hrs</div>
                        <div class="text-gray-400 text-sm uppercase">Total Learning</div>
                    </div>
                    <div>
                        <div class="text-4xl font-black text-isro-orange mb-2">Live</div>
                        <div class="text-gray-400 text-sm uppercase">Expert Sessions</div>
                    </div>
                    <div>
                        <div class="text-4xl font-black text-isro-orange mb-2">₹7,999+</div>
                        <div class="text-gray-400 text-sm uppercase">Affordable Fee</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Pricing Section (Moved after hero) -->
        <section class="bg-gradient-to-br from-isro-blue via-blue-900 to-black py-20" id="pricing">
            <div class="container mx-auto px-6">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-white mb-4">Program Packages</h2>
                        <p class="text-xl text-gray-400">Choose the package that fits your learning goals</p>
                    </div>
                    
                    <div class="grid md:grid-cols-2 gap-8 mb-10">
                        <!-- Without Kit -->
                        <div class="bg-white rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300">
                            <div class="bg-isro-blue text-center py-6">
                                <div class="text-2xl font-black text-white mb-1">Program Only</div>
                                <div class="text-sm text-white/80">Without Hardware Kit</div>
                            </div>
                            <div class="p-8 text-center bg-white">
                                <div class="text-6xl font-black text-isro-blue mb-2">₹7,999</div>
                                <div class="text-gray-600 font-semibold mb-8">Per Student</div>
                                <ul class="text-left space-y-4 mb-8">
                                    <li class="flex items-start">
                                        <i class="fas fa-check text-isro-blue text-lg mr-3 mt-1"></i>
                                        <span class="text-gray-800">8-Week Complete Curriculum</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check text-isro-blue text-lg mr-3 mt-1"></i>
                                        <span class="text-gray-800">Online Theory Sessions</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check text-isro-blue text-lg mr-3 mt-1"></i>
                                        <span class="text-gray-800">Student Workbook & Manuals</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-check text-isro-blue text-lg mr-3 mt-1"></i>
                                        <span class="text-gray-800">ISRO Joint Certificate</span>
                                    </li>
                                </ul>
                                <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20enroll%20in%20the%20ISRO%20Program%20(Without%20Kit%20-%20₹7,999).%20Please%20share%20details!" 
                                   target="_blank"
                                   class="block bg-isro-blue hover:bg-blue-800 text-white font-black py-4 rounded-full text-lg transition-all duration-300 shadow-xl">
                                    <i class="fab fa-whatsapp mr-2"></i>Enroll Now
                                </a>
                            </div>
                        </div>

                        <!-- With Kit -->
                        <div class="bg-white rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300 relative">
                            <div class="absolute top-4 right-4 bg-isro-orange text-white px-4 py-2 rounded-full font-bold text-xs uppercase">
                                RECOMMENDED
                            </div>
                            <div class="bg-isro-orange text-center py-6">
                                <div class="text-2xl font-black text-white mb-1">Complete Program</div>
                                <div class="text-sm text-white/80">With Full Hardware Kits</div>
                            </div>
                            <div class="p-8 text-center bg-white">
                                <div class="text-6xl font-black text-isro-orange mb-2">₹14,999</div>
                                <div class="text-gray-600 font-semibold mb-8">Per Student</div>
                                <ul class="text-left space-y-4 mb-8">
                                    <li class="flex items-start">
                                        <i class="fas fa-check text-isro-orange text-lg mr-3 mt-1"></i>
                                        <span class="text-gray-800 font-bold">Everything in Program Only, PLUS:</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-rocket text-isro-orange text-lg mr-3 mt-1"></i>
                                        <span class="text-gray-800">Complete Model Rocket Kit</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-robot text-isro-orange text-lg mr-3 mt-1"></i>
                                        <span class="text-gray-800">Basic Robotics Kit</span>
                                    </li>
                                    <li class="flex items-start">
                                        <i class="fas fa-microchip text-isro-orange text-lg mr-3 mt-1"></i>
                                        <span class="text-gray-800">Electronics Components</span>
                                    </li>
                                </ul>
                                <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20enroll%20in%20the%20ISRO%20Program%20(With%20Complete%20Kit%20-%20₹14,999).%20Please%20share%20details!" 
                                   target="_blank"
                                   class="block bg-isro-orange hover:bg-orange-600 text-white font-black py-4 rounded-full text-lg transition-all duration-300 shadow-xl">
                                    <i class="fab fa-whatsapp mr-2"></i>Enroll Now
                                </a>
                            </div>
                        </div>
                    </div>

                    <div class="text-center">
                        <p class="text-yellow-400 text-lg">
                            <i class="fas fa-star mr-2"></i><span class="font-bold">Schools & Institutions:</span> Contact for bulk pricing and custom packages
                        </p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Trusted Universities Section -->
        <section class="py-20 bg-gradient-to-br from-orange-50 to-blue-50">
            <div class="container mx-auto px-6">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-gray-900 mb-4">Trusted by Leading Institutions</h2>
                        <p class="text-xl text-gray-600">Students from top universities across India</p>
                    </div>
                    
                    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🎓</div>
                                <p class="font-bold text-gray-800">IIT Delhi</p>
                            </div>
                        </div>
                        <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🎓</div>
                                <p class="font-bold text-gray-800">IIT Bombay</p>
                            </div>
                        </div>
                        <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🎓</div>
                                <p class="font-bold text-gray-800">NIT Trichy</p>
                            </div>
                        </div>
                        <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🎓</div>
                                <p class="font-bold text-gray-800">BITS Pilani</p>
                            </div>
                        </div>
                        <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🎓</div>
                                <p class="font-bold text-gray-800">VIT Vellore</p>
                            </div>
                        </div>
                        <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🎓</div>
                                <p class="font-bold text-gray-800">SRM University</p>
                            </div>
                        </div>
                        <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🎓</div>
                                <p class="font-bold text-gray-800">Manipal Institute</p>
                            </div>
                        </div>
                        <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🎓</div>
                                <p class="font-bold text-gray-800">Anna University</p>
                            </div>
                        </div>
                        <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🎓</div>
                                <p class="font-bold text-gray-800">DTU Delhi</p>
                            </div>
                        </div>
                        <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🎓</div>
                                <p class="font-bold text-gray-800">VNIT Nagpur</p>
                            </div>
                        </div>
                        <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🎓</div>
                                <p class="font-bold text-gray-800">Jadavpur University</p>
                            </div>
                        </div>
                        <div class="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center">
                            <div class="text-center">
                                <div class="text-4xl mb-2">🎓</div>
                                <p class="font-bold text-gray-800">COEP Pune</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Benefits Section -->
        <section class="py-20 bg-white">
            <div class="container mx-auto px-6">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-gray-900 mb-4">Why Join This Program?</h2>
                        <p class="text-xl text-gray-600">Comprehensive learning experience with ISRO collaboration</p>
                    </div>
                    
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div class="bg-gradient-to-br from-orange-50 to-white border-2 border-isro-orange rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                            <div class="w-16 h-16 bg-isro-orange rounded-full flex items-center justify-center mb-6">
                                <i class="fas fa-certificate text-white text-2xl"></i>
                            </div>
                            <h3 class="text-2xl font-black text-gray-900 mb-4">ISRO Joint Certificate</h3>
                            <p class="text-gray-700 leading-relaxed">Official certificate from ISRO + PassionBots, recognized across aerospace and robotics industries</p>
                        </div>
                        
                        <div class="bg-gradient-to-br from-blue-50 to-white border-2 border-isro-blue rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                            <div class="w-16 h-16 bg-isro-blue rounded-full flex items-center justify-center mb-6">
                                <i class="fas fa-box-open text-white text-2xl"></i>
                            </div>
                            <h3 class="text-2xl font-black text-gray-900 mb-4">Complete Hardware Kits</h3>
                            <p class="text-gray-700 leading-relaxed">Model rocket kit and robotics components delivered to your doorstep for hands-on learning</p>
                        </div>
                        
                        <div class="bg-gradient-to-br from-orange-50 to-white border-2 border-isro-orange rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                            <div class="w-16 h-16 bg-isro-orange rounded-full flex items-center justify-center mb-6">
                                <i class="fas fa-chalkboard-teacher text-white text-2xl"></i>
                            </div>
                            <h3 class="text-2xl font-black text-gray-900 mb-4">Live Expert Sessions</h3>
                            <p class="text-gray-700 leading-relaxed">8 weeks of live interactive sessions with ISRO scientists and aerospace engineers</p>
                        </div>
                        
                        <div class="bg-gradient-to-br from-blue-50 to-white border-2 border-isro-blue rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                            <div class="w-16 h-16 bg-isro-blue rounded-full flex items-center justify-center mb-6">
                                <i class="fas fa-rocket text-white text-2xl"></i>
                            </div>
                            <h3 class="text-2xl font-black text-gray-900 mb-4">Live Rocket Launch</h3>
                            <p class="text-gray-700 leading-relaxed">Experience the thrill of launching your own model rocket under expert supervision</p>
                        </div>
                        
                        <div class="bg-gradient-to-br from-orange-50 to-white border-2 border-isro-orange rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                            <div class="w-16 h-16 bg-isro-orange rounded-full flex items-center justify-center mb-6">
                                <i class="fas fa-user-tie text-white text-2xl"></i>
                            </div>
                            <h3 class="text-2xl font-black text-gray-900 mb-4">Industry Mentorship</h3>
                            <p class="text-gray-700 leading-relaxed">Personal guidance from ISRO veterans and aerospace industry professionals</p>
                        </div>
                        
                        <div class="bg-gradient-to-br from-blue-50 to-white border-2 border-isro-blue rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                            <div class="w-16 h-16 bg-isro-blue rounded-full flex items-center justify-center mb-6">
                                <i class="fas fa-users text-white text-2xl"></i>
                            </div>
                            <h3 class="text-2xl font-black text-gray-900 mb-4">Lifetime Community</h3>
                            <p class="text-gray-700 leading-relaxed">Join exclusive alumni network with access to workshops, webinars, and career opportunities</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Mentors Section -->
        <section class="py-20 bg-gradient-to-br from-blue-50 to-white">
            <div class="container mx-auto px-6">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-gray-900 mb-4">Learn From The Best</h2>
                        <p class="text-xl text-gray-600">Expert guidance from ISRO scientists and aerospace professionals</p>
                    </div>
                    
                    <div class="grid md:grid-cols-2 gap-8">
                        <!-- Mentor 1 -->
                        <div class="bg-white rounded-2xl shadow-xl p-8 border-2 border-isro-blue hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                            <div class="flex items-start gap-6">
                                <div class="w-20 h-20 rounded-full bg-gradient-to-br from-isro-blue to-blue-600 flex items-center justify-center flex-shrink-0">
                                    <i class="fas fa-user-astronaut text-white text-2xl"></i>
                                </div>
                                <div class="flex-1">
                                    <h3 class="text-2xl font-black text-gray-900 mb-1">Dr. Rajesh Kumar</h3>
                                    <p class="text-isro-orange font-bold mb-3">Senior Scientist, ISRO</p>
                                    <p class="text-gray-700 mb-4">20+ years at ISRO working on satellite propulsion systems and Chandrayaan missions</p>
                                    <div class="flex flex-wrap gap-2">
                                        <span class="bg-blue-100 text-isro-blue px-3 py-1 rounded-full text-sm font-semibold">Rocket Propulsion</span>
                                        <span class="bg-blue-100 text-isro-blue px-3 py-1 rounded-full text-sm font-semibold">Satellite Systems</span>
                                        <span class="bg-blue-100 text-isro-blue px-3 py-1 rounded-full text-sm font-semibold">Mission Planning</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Mentor 2 -->
                        <div class="bg-white rounded-2xl shadow-xl p-8 border-2 border-isro-orange hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                            <div class="flex items-start gap-6">
                                <div class="w-20 h-20 rounded-full bg-gradient-to-br from-isro-orange to-orange-600 flex items-center justify-center flex-shrink-0">
                                    <i class="fas fa-satellite text-white text-2xl"></i>
                                </div>
                                <div class="flex-1">
                                    <h3 class="text-2xl font-black text-gray-900 mb-1">Dr. Priya Sharma</h3>
                                    <p class="text-isro-orange font-bold mb-3">Robotics Lead, ISRO</p>
                                    <p class="text-gray-700 mb-4">Lead engineer for ISRO's rover missions, specializing in autonomous navigation systems</p>
                                    <div class="flex flex-wrap gap-2">
                                        <span class="bg-orange-100 text-isro-orange px-3 py-1 rounded-full text-sm font-semibold">Space Robotics</span>
                                        <span class="bg-orange-100 text-isro-orange px-3 py-1 rounded-full text-sm font-semibold">AI Systems</span>
                                        <span class="bg-orange-100 text-isro-orange px-3 py-1 rounded-full text-sm font-semibold">Rover Design</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Mentor 3 -->
                        <div class="bg-white rounded-2xl shadow-xl p-8 border-2 border-isro-blue hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                            <div class="flex items-start gap-6">
                                <div class="w-20 h-20 rounded-full bg-gradient-to-br from-isro-blue to-blue-600 flex items-center justify-center flex-shrink-0">
                                    <i class="fas fa-rocket text-white text-2xl"></i>
                                </div>
                                <div class="flex-1">
                                    <h3 class="text-2xl font-black text-gray-900 mb-1">Prof. Anil Verma</h3>
                                    <p class="text-isro-orange font-bold mb-3">Aerospace Engineer</p>
                                    <p class="text-gray-700 mb-4">Former ISRO scientist, now professor teaching aerodynamics and rocket design at IIT Delhi</p>
                                    <div class="flex flex-wrap gap-2">
                                        <span class="bg-blue-100 text-isro-blue px-3 py-1 rounded-full text-sm font-semibold">Aerodynamics</span>
                                        <span class="bg-blue-100 text-isro-blue px-3 py-1 rounded-full text-sm font-semibold">Rocket Design</span>
                                        <span class="bg-blue-100 text-isro-blue px-3 py-1 rounded-full text-sm font-semibold">Flight Mechanics</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Mentor 4 -->
                        <div class="bg-white rounded-2xl shadow-xl p-8 border-2 border-isro-orange hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                            <div class="flex items-start gap-6">
                                <div class="w-20 h-20 rounded-full bg-gradient-to-br from-isro-orange to-orange-600 flex items-center justify-center flex-shrink-0">
                                    <i class="fas fa-microchip text-white text-2xl"></i>
                                </div>
                                <div class="flex-1">
                                    <h3 class="text-2xl font-black text-gray-900 mb-1">Er. Suresh Nair</h3>
                                    <p class="text-isro-orange font-bold mb-3">Electronics Specialist</p>
                                    <p class="text-gray-700 mb-4">15+ years developing embedded systems and telemetry solutions for ISRO's satellite programs</p>
                                    <div class="flex flex-wrap gap-2">
                                        <span class="bg-orange-100 text-isro-orange px-3 py-1 rounded-full text-sm font-semibold">Embedded Systems</span>
                                        <span class="bg-orange-100 text-isro-orange px-3 py-1 rounded-full text-sm font-semibold">Telemetry</span>
                                        <span class="bg-orange-100 text-isro-orange px-3 py-1 rounded-full text-sm font-semibold">IoT</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Testimonials Section -->
        <section class="py-20 bg-white">
            <div class="container mx-auto px-6">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-gray-900 mb-4">What Students Say</h2>
                        <p class="text-xl text-gray-600">Real feedback from our ISRO program participants</p>
                    </div>
                    
                    <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <!-- Testimonial 1 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-blue flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">AK</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Arjun Kumar</h4>
                                    <p class="text-sm text-gray-600">IIT Delhi, B.Tech 3rd Year</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"Building and launching my own rocket was a dream come true! The ISRO mentors provided incredible insights into real space missions."</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 2 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-orange flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">PS</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Priya Sharma</h4>
                                    <p class="text-sm text-gray-600">NIT Trichy, M.Tech 1st Year</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"The hands-on robotics sessions were amazing! I learned how ISRO designs autonomous rovers for moon missions."</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 3 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-blue flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">RV</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Rahul Verma</h4>
                                    <p class="text-sm text-gray-600">BITS Pilani, B.E 2nd Year</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"Getting a certificate from ISRO is a huge boost for my aerospace engineering career. Highly recommend this program!"</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 4 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-orange flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">SN</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Sneha Nair</h4>
                                    <p class="text-sm text-gray-600">VIT Vellore, B.Tech 4th Year</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"The live rocket launch experience was unforgettable! Understanding propulsion systems from ISRO scientists was the highlight."</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 5 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-blue flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">AM</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Amit Mehta</h4>
                                    <p class="text-sm text-gray-600">SRM University, B.Tech 3rd Year</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"Best investment for anyone interested in space technology. The hardware kits are professional grade and mentorship is world-class."</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 6 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-orange flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">KS</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Kavya Singh</h4>
                                    <p class="text-sm text-gray-600">DTU Delhi, M.Tech 2nd Year</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"The curriculum covers everything from rocket design to space robotics. It's comprehensive and practical at the same time."</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 7 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-blue flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">DP</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Deepak Patel</h4>
                                    <p class="text-sm text-gray-600">Manipal Institute, B.E 2nd Year</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"Learning about Chandrayaan missions directly from ISRO team members was surreal. This program is a must for space enthusiasts!"</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 8 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-orange flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">NT</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Neha Tripathi</h4>
                                    <p class="text-sm text-gray-600">Anna University, B.Tech 3rd Year</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"The program helped me understand the complete lifecycle of a space mission. Excellent preparation for ISRO YUVIKA!"</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 9 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-blue flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">VK</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Vikram Kumar</h4>
                                    <p class="text-sm text-gray-600">VNIT Nagpur, M.Tech 1st Year</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"The combination of theory and hands-on practice is perfect. Built my own robot and learned telemetry systems!"</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 10 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-orange flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">AD</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Ananya Das</h4>
                                    <p class="text-sm text-gray-600">Jadavpur University, B.Tech 4th Year</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"Amazing networking opportunity with fellow space enthusiasts. The alumni community continues to support even after program completion."</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 11 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-blue flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">SJ</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Sanjay Joshi</h4>
                                    <p class="text-sm text-gray-600">COEP Pune, B.E 3rd Year</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"The rocket launch day was incredible! Seeing your creation fly into the sky with real rocket principles is mind-blowing."</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 12 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-orange flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">MP</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Meera Pillai</h4>
                                    <p class="text-sm text-gray-600">IIT Bombay, B.Tech 2nd Year</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"Excellent program structure. Each week builds on the previous, making complex space technology concepts easy to understand."</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 13 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-blue flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">TM</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Tarun Malhotra</h4>
                                    <p class="text-sm text-gray-600">Class 12, PCM Stream</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"As a 12th grader, this program gave me clear direction for aerospace engineering. Now I'm confident about my career path!"</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 14 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-orange flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">RC</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Riya Chatterjee</h4>
                                    <p class="text-sm text-gray-600">First Year Engineering</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"The mentors are patient and explain everything clearly. Even with basic knowledge, I could follow along and build amazing projects!"</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>

                        <!-- Testimonial 15 -->
                        <div class="bg-green-50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-green-500">
                            <div class="flex items-center gap-3 mb-4">
                                <div class="w-12 h-12 rounded-full bg-isro-blue flex items-center justify-center">
                                    <span class="text-white font-bold text-lg">HG</span>
                                </div>
                                <div>
                                    <h4 class="font-bold text-gray-900">Harsh Gupta</h4>
                                    <p class="text-sm text-gray-600">Working Professional, Tech</p>
                                </div>
                            </div>
                            <p class="text-gray-800 leading-relaxed mb-3">"Switched careers from software to aerospace after this program. The ISRO certificate and hands-on experience were game changers!"</p>
                            <div class="flex text-yellow-500">
                                <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- FAQ Section -->
        <section class="py-20 bg-gradient-to-br from-orange-50 to-blue-50" id="faq">
            <div class="container mx-auto px-6">
                <div class="max-w-4xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-gray-900 mb-4">Frequently Asked Questions</h2>
                        <p class="text-xl text-gray-600">Everything you need to know about the ISRO program</p>
                    </div>
                    
                    <div class="space-y-4">
                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-orange">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">Who can join this program?</summary>
                            <p class="text-gray-700 mt-4">Students from Class 8-12, engineering undergraduates, postgraduates, and working professionals interested in space technology can join. No prior experience required!</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-blue">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">Is the ISRO certificate recognized?</summary>
                            <p class="text-gray-700 mt-4">Yes! The joint certificate from ISRO and PassionBots is recognized in the aerospace industry and adds significant value to your resume for space-related careers.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-orange">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">What's included in the hardware kit?</summary>
                            <p class="text-gray-700 mt-4">The ₹14,999 package includes a complete model rocket kit with all components, basic robotics kit with Arduino, sensors, actuators, electronics components, and safety equipment.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-blue">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">Do I need prior knowledge in aerospace?</summary>
                            <p class="text-gray-700 mt-4">No prior aerospace knowledge needed! The program starts from basics and gradually builds up to advanced concepts. Basic physics and mathematics knowledge is sufficient.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-orange">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">How are the live sessions conducted?</summary>
                            <p class="text-gray-700 mt-4">All theory sessions are conducted online via Zoom. Practical/hands-on sessions can be attended at our centers or done remotely with shipped kits. Weekend batches available.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-blue">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">When does the next batch start?</summary>
                            <p class="text-gray-700 mt-4">New batches start on 10th January 2026. Limited seats available. We recommend enrolling early to secure your spot and receive materials on time.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-orange">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">Can I do the program without the kit?</summary>
                            <p class="text-gray-700 mt-4">Yes! The ₹7,999 option includes all theory sessions, virtual labs, simulations, and ISRO certificate. You can upgrade to the kit package anytime during the program.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-blue">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">What is the rocket launch experience?</summary>
                            <p class="text-gray-700 mt-4">In Week 8, students launch their own model rockets! We provide launch site, safety supervision, and all necessary equipment. It's a supervised, safe, and thrilling experience.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-orange">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">Are there any placement opportunities?</summary>
                            <p class="text-gray-700 mt-4">While we don't guarantee placements, our alumni network includes connections with space startups, research labs, and aerospace companies. We provide career guidance and referrals.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-blue">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">What if I miss a live session?</summary>
                            <p class="text-gray-700 mt-4">All sessions are recorded and available for 1 year. You can watch recordings anytime. However, we strongly encourage attending live for maximum interaction with mentors.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-orange">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">Is there any scholarship available?</summary>
                            <p class="text-gray-700 mt-4">We offer merit-based scholarships for exceptional students. Contact our team with your academic records and motivation letter for scholarship consideration.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-blue">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">Can schools/colleges organize group enrollment?</summary>
                            <p class="text-gray-700 mt-4">Yes! We offer special bulk pricing and custom packages for institutions. Minimum 10 students required. Contact us for institutional partnerships and pricing.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-orange">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">What is the program schedule?</summary>
                            <p class="text-gray-700 mt-4">8 weeks total, with 2-3 sessions per week (6-8 hours/week). Weekend and weekday batches available. Flexible timing for working professionals and students.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-blue">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">Do I get lifetime access to materials?</summary>
                            <p class="text-gray-700 mt-4">Yes! All study materials, recordings, simulation software access, and community membership are lifetime. You can revisit content anytime even after program completion.</p>
                        </details>

                        <details class="bg-white rounded-xl shadow-lg p-6 border-l-4 border-isro-orange">
                            <summary class="font-bold text-lg text-gray-900 cursor-pointer">How do I enroll?</summary>
                            <p class="text-gray-700 mt-4">Click the WhatsApp button on this page, select your package (₹7,999 or ₹14,999), and our team will guide you through the enrollment process. Payment plans available!</p>
                        </details>
                    </div>
                </div>
            </div>
        </section>

        <!-- Program Objectives -->
        <section class="py-20 bg-white">
            <div class="container mx-auto px-6">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-isro-blue mb-4">Program Objectives</h2>
                        <p class="text-xl text-gray-700 font-medium">Building India's next generation of space scientists</p>
                    </div>

                    <div class="grid md:grid-cols-2 gap-8">
                        <div class="bg-gradient-to-br from-blue-50 to-blue-100 border-4 border-isro-blue rounded-xl p-8 shadow-xl">
                            <div class="flex items-start">
                                <div class="w-12 h-12 bg-isro-orange rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                    <i class="fas fa-satellite text-white text-xl"></i>
                                </div>
                                <div>
                                    <h3 class="text-2xl font-black mb-3 text-isro-blue">ISRO Mission Knowledge</h3>
                                    <p class="text-gray-800 font-medium">Learn about ISRO's PSLV, GSLV, Chandrayaan, Mangalyaan missions and understand India's space program</p>
                                </div>
                            </div>
                        </div>

                        <div class="bg-white border-4 border-isro-orange rounded-xl p-8 shadow-xl">
                            <div class="flex items-start">
                                <div class="w-12 h-12 bg-isro-blue rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                    <i class="fas fa-rocket text-white text-xl"></i>
                                </div>
                                <div>
                                    <h3 class="text-2xl font-black mb-3 text-isro-orange">Hands-On Rocketry Skills</h3>
                                    <p class="text-gray-800 font-medium">Build and launch model rockets, understand propulsion, aerodynamics, and recovery systems</p>
                                </div>
                            </div>
                        </div>

                        <div class="bg-gradient-to-br from-orange-50 to-orange-100 border-4 border-isro-orange rounded-xl p-8 shadow-xl">
                            <div class="flex items-start">
                                <div class="w-12 h-12 bg-isro-blue rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                    <i class="fas fa-robot text-white text-xl"></i>
                                </div>
                                <div>
                                    <h3 class="text-2xl font-black mb-3 text-isro-orange">Robotics & Electronics</h3>
                                    <p class="text-gray-800 font-medium">Master sensors, actuators, Arduino programming, and build space-inspired robotic systems</p>
                                </div>
                            </div>
                        </div>

                        <div class="bg-white border-4 border-isro-blue rounded-xl p-8 shadow-xl">
                            <div class="flex items-start">
                                <div class="w-12 h-12 bg-isro-orange rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                                    <i class="fas fa-trophy text-white text-xl"></i>
                                </div>
                                <div>
                                    <h3 class="text-2xl font-black mb-3 text-isro-blue">Career Preparation</h3>
                                    <p class="text-gray-800 font-medium">Get ready for ISRO YUVIKA, internships, STEM competitions, and engineering careers</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- 8-Week Curriculum -->
        <section class="py-20 bg-gradient-to-br from-isro-blue via-black to-isro-blue" id="curriculum">
            <div class="container mx-auto px-6">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-isro-orange mb-4">8-Week Curriculum</h2>
                        <p class="text-xl text-white">Comprehensive learning journey from theory to launch</p>
                    </div>

                    <div class="grid md:grid-cols-2 gap-6">
                        <!-- Week 1 -->
                        <div class="bg-white rounded-xl shadow-2xl p-6 border-4 border-isro-orange">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-isro-orange text-white rounded-full flex items-center justify-center font-black text-xl mr-4">1</div>
                                <h3 class="text-2xl font-black text-isro-blue">Space Science & ISRO</h3>
                            </div>
                            <p class="text-gray-800 mb-3 font-medium">History of space exploration, ISRO missions overview, ethics & scientific temperament</p>
                            <div class="text-sm text-black font-semibold"><i class="fas fa-clock mr-2"></i>6 hours theory</div>
                        </div>

                        <!-- Week 2 -->
                        <div class="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl shadow-2xl p-6 border-4 border-isro-orange">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-isro-blue text-white rounded-full flex items-center justify-center font-black text-xl mr-4">2</div>
                                <h3 class="text-2xl font-black text-isro-orange">Rocketry & Aerodynamics</h3>
                            </div>
                            <p class="text-gray-800 mb-3 font-medium">Newton's laws, thrust/drag/lift, rocket motion, water rocket experiments</p>
                            <div class="text-sm text-isro-orange font-semibold"><i class="fas fa-clock mr-2"></i>6 hrs theory + hands-on</div>
                        </div>

                        <!-- Week 3 -->
                        <div class="bg-gradient-to-br from-blue-900 to-black rounded-xl shadow-2xl p-6 border-4 border-isro-blue">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-isro-orange text-white rounded-full flex items-center justify-center font-black text-xl mr-4">3</div>
                                <h3 class="text-2xl font-black text-isro-orange">Rocket Propulsion</h3>
                            </div>
                            <p class="text-white mb-3 font-medium">Solid/liquid propellants, rocket chemistry, ISRO propulsion systems case study</p>
                            <div class="text-sm text-isro-orange font-semibold"><i class="fas fa-clock mr-2"></i>6 hrs + demos</div>
                        </div>

                        <!-- Week 4 -->
                        <div class="bg-white rounded-xl shadow-2xl p-6 border-4 border-isro-blue">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-isro-blue text-white rounded-full flex items-center justify-center font-black text-xl mr-4">4</div>
                                <h3 class="text-2xl font-black text-isro-blue">Model Rocket Build</h3>
                            </div>
                            <p class="text-gray-800 mb-3 font-medium">Rocket assembly, parachute system, recovery integration, safety protocols</p>
                            <div class="text-sm text-isro-blue font-semibold"><i class="fas fa-wrench mr-2"></i>8 hrs hands-on</div>
                        </div>

                        <!-- Week 5 -->
                        <div class="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl shadow-2xl p-6 border-4 border-isro-orange">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-isro-blue text-white rounded-full flex items-center justify-center font-black text-xl mr-4">5</div>
                                <h3 class="text-2xl font-black text-isro-orange">Space Robotics</h3>
                            </div>
                            <p class="text-gray-800 mb-3 font-medium">Robotics basics, ISRO rovers, sensors/actuators, Arduino programming</p>
                            <div class="text-sm text-isro-orange font-semibold"><i class="fas fa-clock mr-2"></i>6 hrs + robot build</div>
                        </div>

                        <!-- Week 6 -->
                        <div class="bg-gradient-to-br from-blue-900 to-black rounded-xl shadow-2xl p-6 border-4 border-isro-blue">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-isro-orange text-white rounded-full flex items-center justify-center font-black text-xl mr-4">6</div>
                                <h3 class="text-2xl font-black text-isro-orange">Electronics & Coding</h3>
                            </div>
                            <p class="text-white mb-3 font-medium">Embedded systems, telemetry, satellite subsystems, space automation project</p>
                            <div class="text-sm text-isro-orange font-semibold"><i class="fas fa-laptop-code mr-2"></i>6 hrs coding</div>
                        </div>

                        <!-- Week 7 -->
                        <div class="bg-white rounded-xl shadow-2xl p-6 border-4 border-isro-orange">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-isro-orange text-white rounded-full flex items-center justify-center font-black text-xl mr-4">7</div>
                                <h3 class="text-2xl font-black text-isro-orange">Simulation & Planning</h3>
                            </div>
                            <p class="text-gray-800 mb-3 font-medium">Trajectory planning, mission lifecycle, OpenRocket simulation, space data analysis</p>
                            <div class="text-sm text-isro-orange font-semibold"><i class="fas fa-chart-line mr-2"></i>6 hrs simulation</div>
                        </div>

                        <!-- Week 8 -->
                        <div class="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl shadow-2xl p-6 border-4 border-isro-blue">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-isro-orange text-white rounded-full flex items-center justify-center font-black text-xl mr-4">8</div>
                                <h3 class="text-2xl font-black text-isro-blue">Launch & Certification</h3>
                            </div>
                            <p class="text-gray-800 mb-3 font-medium">Live rocket launch, robotics demo, data analysis, final evaluation, certificate ceremony</p>
                            <div class="text-sm text-isro-blue font-semibold"><i class="fas fa-rocket mr-2"></i>8-10 hrs finale</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Capstone Projects -->
        <section class="py-20 bg-white" id="projects">
            <div class="container mx-auto px-6">
                <div class="max-w-6xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-black mb-4">Capstone Projects</h2>
                        <p class="text-xl text-gray-700 font-medium">Choose your final project and showcase your skills</p>
                    </div>

                    <div class="grid md:grid-cols-4 gap-6">
                        <div class="bg-white border-4 border-isro-blue rounded-xl p-6 text-center shadow-xl">
                            <div class="text-5xl mb-4">🚀</div>
                            <h3 class="font-black text-xl mb-2 text-isro-blue">Model Rocket</h3>
                            <p class="text-gray-800 font-medium">Design & Launch</p>
                        </div>
                        <div class="bg-gradient-to-br from-orange-50 to-orange-100 border-4 border-isro-orange rounded-xl p-6 text-center shadow-xl">
                            <div class="text-5xl mb-4">🤖</div>
                            <h3 class="font-black text-xl mb-2 text-isro-orange">Space Rover</h3>
                            <p class="text-gray-800 font-medium">Prototype Build</p>
                        </div>
                        <div class="bg-gradient-to-br from-blue-900 to-black border-4 border-isro-blue rounded-xl p-6 text-center shadow-xl">
                            <div class="text-5xl mb-4">🛰️</div>
                            <h3 class="font-black text-xl mb-2 text-isro-orange">Satellite Model</h3>
                            <p class="text-white font-medium">Subsystem Design</p>
                        </div>
                        <div class="bg-white border-4 border-isro-orange rounded-xl p-6 text-center shadow-xl">
                            <div class="text-5xl mb-4">📋</div>
                            <h3 class="font-black text-xl mb-2 text-isro-blue">Mission Proposal</h3>
                            <p class="text-gray-800 font-medium">Your ISRO Mission</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Deliverables -->
        <section class="py-20 bg-gradient-to-br from-isro-blue to-black">
            <div class="container mx-auto px-6">
                <div class="max-w-5xl mx-auto">
                    <div class="text-center mb-16">
                        <h2 class="text-4xl font-black text-isro-orange mb-4">What You Get</h2>
                        <p class="text-xl text-white font-medium">Complete learning package</p>
                    </div>

                    <div class="grid md:grid-cols-3 gap-8">
                        <div class="bg-white rounded-xl shadow-2xl p-8 text-center border-4 border-passion-yellow">
                            <div class="w-16 h-16 bg-passion-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                                <i class="fas fa-rocket text-black text-2xl"></i>
                            </div>
                            <h3 class="font-black text-xl mb-2 text-black">Model Rocket Kit</h3>
                            <p class="text-gray-800 font-medium">Complete rocket with all components</p>
                        </div>

                        <div class="bg-white rounded-xl shadow-2xl p-8 text-center border-4 border-black">
                            <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                                <i class="fas fa-robot text-passion-yellow text-2xl"></i>
                            </div>
                            <h3 class="font-black text-xl mb-2 text-black">Robotics Kit</h3>
                            <p class="text-gray-800 font-medium">Arduino-based robot components</p>
                        </div>

                        <div class="bg-white rounded-xl shadow-2xl p-8 text-center border-4 border-passion-yellow">
                            <div class="w-16 h-16 bg-passion-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                                <i class="fas fa-book text-black text-2xl"></i>
                            </div>
                            <h3 class="font-black text-xl mb-2 text-black">Student Workbook</h3>
                            <p class="text-gray-800 font-medium">Manuals & study materials</p>
                        </div>

                        <div class="bg-white rounded-xl shadow-2xl p-8 text-center border-4 border-black">
                            <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                                <i class="fas fa-certificate text-passion-yellow text-2xl"></i>
                            </div>
                            <h3 class="font-black text-xl mb-2 text-black">Joint Certificate</h3>
                            <p class="text-gray-800 font-medium">ISRO + PassionBots certification</p>
                        </div>

                        <div class="bg-white rounded-xl shadow-2xl p-8 text-center border-4 border-passion-yellow">
                            <div class="w-16 h-16 bg-passion-yellow rounded-full flex items-center justify-center mx-auto mb-4">
                                <i class="fas fa-chart-bar text-black text-2xl"></i>
                            </div>
                            <h3 class="font-black text-xl mb-2 text-black">Evaluation Report</h3>
                            <p class="text-gray-800 font-medium">Detailed project assessment</p>
                        </div>

                        <div class="bg-white rounded-xl shadow-2xl p-8 text-center border-4 border-black">
                            <div class="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                                <i class="fas fa-users text-passion-yellow text-2xl"></i>
                            </div>
                            <h3 class="font-black text-xl mb-2 text-black">Community Access</h3>
                            <p class="text-gray-800 font-medium">Alumni network & support</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="py-20 isro-bg stars">
            <div class="container mx-auto px-6">
                <div class="max-w-4xl mx-auto text-center">
                    <h2 class="text-4xl md:text-5xl font-black text-white mb-6">
                        Launch Your Space Career with ISRO!
                    </h2>
                    <p class="text-xl text-white mb-10">
                        Join India's premier space technology program and learn from the best. Limited seats available!
                    </p>

                    <div class="bg-passion-yellow/20 backdrop-blur-sm border-4 border-passion-yellow rounded-2xl p-8 mb-10">
                        <div class="grid md:grid-cols-2 gap-8 mb-6">
                            <div class="bg-black/50 p-6 rounded-xl border-2 border-white">
                                <div class="text-5xl font-black text-white mb-2">₹7,999</div>
                                <div class="text-passion-yellow font-bold text-lg mb-2">Without Kit</div>
                                <div class="text-gray-300 text-sm">8 Weeks + Certificate</div>
                            </div>
                            <div class="bg-black/50 p-6 rounded-xl border-2 border-passion-yellow">
                                <div class="text-5xl font-black text-passion-yellow mb-2">₹14,999</div>
                                <div class="text-white font-bold text-lg mb-2">With Complete Kits</div>
                                <div class="text-gray-300 text-sm">Rocket + Robot + All Materials</div>
                            </div>
                        </div>
                        <div class="text-xl text-white font-bold">
                            <i class="fas fa-star text-passion-yellow mr-2"></i>Schools & Institutions: Bulk Pricing Available
                        </div>
                    </div>

                    <div class="flex flex-col md:flex-row gap-4 justify-center mb-6">
                        <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20enroll%20in%20the%20ISRO%20Program%20(₹7,999%20Without%20Kit).%20Please%20share%20details!" 
                           target="_blank"
                           class="inline-block bg-white hover:bg-gray-100 text-black border-2 border-passion-yellow font-black px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl">
                            <i class="fab fa-whatsapp mr-2"></i>Enroll Without Kit - ₹7,999
                        </a>
                        <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20enroll%20in%20the%20ISRO%20Program%20(₹14,999%20With%20Complete%20Kit).%20Please%20share%20details!" 
                           target="_blank"
                           class="inline-block bg-passion-yellow hover:bg-yellow-400 text-black font-black px-8 py-4 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl">
                            <i class="fab fa-whatsapp mr-2"></i>Enroll With Kit - ₹14,999
                        </a>
                    </div>

                    <p class="text-white mt-6">
                        <i class="fas fa-phone mr-2"></i>Call us: +91 91373 61474 | <i class="fas fa-envelope mr-2 ml-4"></i>info@passionbots.in
                    </p>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-black text-white py-12 border-t-4 border-passion-yellow">
            <div class="container mx-auto px-6">
                <div class="text-center">
                    <div class="flex items-center justify-center gap-8 mb-6">
                        <div class="text-2xl font-black">
                            <span class="text-white">Passion</span><span class="text-passion-yellow">Bots</span>
                        </div>
                        <div class="text-gray-500">×</div>
                        <div class="text-2xl font-black text-passion-yellow">ISRO</div>
                    </div>
                    <p class="text-gray-400 mb-6">Official Collaboration Program | Aligned with ISRO YUVIKA & NEP 2020</p>
                    <div class="flex items-center justify-center gap-6 text-gray-400 flex-wrap">
                        <a href="tel:+919137361474" class="hover:text-passion-yellow transition-colors">
                            <i class="fas fa-phone mr-2"></i>+91 91373 61474
                        </a>
                        <a href="mailto:info@passionbots.in" class="hover:text-passion-yellow transition-colors">
                            <i class="fas fa-envelope mr-2"></i>info@passionbots.in
                        </a>
                        <a href="https://www.passionbots.in" target="_blank" class="hover:text-passion-yellow transition-colors">
                            <i class="fas fa-globe mr-2"></i>passionbots.in
                        </a>
                        <a href="https://www.isro.gov.in" target="_blank" class="hover:text-passion-yellow transition-colors">
                            <i class="fas fa-satellite mr-2"></i>isro.gov.in
                        </a>
                    </div>
                    <div class="mt-6 pt-6 border-t border-gray-700 text-gray-500">
                        &copy; 2026 PassionBots × ISRO. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>

        <!-- Three.js Library -->
        <script src="https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js"></script>
        
        <!-- GLTFLoader (ES Module via import map) -->
        <script type="importmap">
        {
            "imports": {
                "three": "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
                "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"
            }
        }
        </script>
        
        <!-- Load GLTFLoader -->
        <script type="module">
            import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
            THREE.GLTFLoader = GLTFLoader;
            
            // Load PSLV viewer script
            const script = document.createElement('script');
            script.src = '/static/pslv-viewer-bright.js';
            document.body.appendChild(script);
        </script>
    </body>
    </html>
  `)
})

// AR/VR Training Programs & Internships
app.get('/ar-vr-program', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>AR/VR Training Programs | PassionBots - Unity 3D, Metaverse Development</title>
        <meta name="description" content="Master AR/VR development with PassionBots. Unity 3D, C#, Mixed Reality training. 4-8 week programs with placement support and industry certifications.">
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script>
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'passion-purple': '#8B5CF6',
                  'passion-cyan': '#06B6D4',
                  'passion-pink': '#EC4899',
                  'passion-dark': '#0a0e27',
                }
              }
            }
          }
        </script>
        <style>
          .gradient-bg {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          }
          .vr-glow {
            box-shadow: 0 0 30px rgba(139, 92, 246, 0.5);
          }
        </style>
    </head>
    <body class="bg-white">
        <!-- Navigation -->
        <nav class="bg-gradient-to-r from-purple-900 via-purple-700 to-cyan-600 fixed w-full top-0 z-50 shadow-2xl">
            <div class="container mx-auto px-6 py-4">
                <div class="flex items-center justify-between">
                    <a href="/" class="text-2xl font-black text-white">
                        Passion<span class="text-cyan-300">Bots</span>
                    </a>
                    <a href="/" class="text-white hover:text-cyan-300 transition-colors font-semibold">
                        <i class="fas fa-arrow-left mr-2"></i>Back to Home
                    </a>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="relative min-h-screen flex items-center justify-center overflow-hidden gradient-bg pt-20">
            <div class="absolute inset-0 opacity-20">
                <div class="absolute w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style="top: 10%; left: 20%;"></div>
                <div class="absolute w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style="top: 50%; right: 20%; animation-delay: 1s;"></div>
            </div>
            
            <div class="container mx-auto px-4 py-20 relative z-10">
                <div class="max-w-7xl mx-auto">
                    <div class="text-center mb-12">
                        <div class="inline-flex items-center bg-white/10 backdrop-blur-md border-2 border-white/30 px-6 py-3 rounded-full text-white font-bold text-sm uppercase tracking-wide mb-6">
                            <i class="fas fa-vr-cardboard mr-2"></i>Gateway to the Metaverse
                        </div>
                        <h1 class="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
                            AR/VR Training Programs<br/>
                            <span class="text-cyan-300">& Industry Internships</span>
                        </h1>
                        <p class="text-xl md:text-2xl text-white/90 font-light max-w-4xl mx-auto mb-8">
                            From 8-week structured courses to intensive industry internships. Master Unity 3D, C#, and Extended Reality development.
                        </p>
                    </div>

                    <!-- Stats -->
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                        <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border-2 border-white/20">
                            <div class="text-4xl font-black text-cyan-300 mb-2">500+</div>
                            <div class="text-white text-sm font-semibold">Students Trained</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border-2 border-white/20">
                            <div class="text-4xl font-black text-cyan-300 mb-2">4-8</div>
                            <div class="text-white text-sm font-semibold">Weeks Duration</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border-2 border-white/20">
                            <div class="text-4xl font-black text-cyan-300 mb-2">Unity</div>
                            <div class="text-white text-sm font-semibold">Core Platform</div>
                        </div>
                        <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 text-center border-2 border-white/20">
                            <div class="text-4xl font-black text-cyan-300 mb-2">100%</div>
                            <div class="text-white text-sm font-semibold">Placement Support</div>
                        </div>
                    </div>

                    <!-- CTA Buttons -->
                    <div class="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="#programs" class="bg-white text-purple-900 hover:bg-cyan-300 font-black py-5 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl text-center">
                            <i class="fas fa-graduation-cap mr-3"></i>Explore Programs
                        </a>
                        <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20know%20about%20AR/VR%20programs" target="_blank" class="bg-transparent border-2 border-white text-white hover:bg-white hover:text-purple-900 font-black py-5 px-10 rounded-full text-lg transition-all duration-300 text-center">
                            <i class="fab fa-whatsapp mr-3"></i>Get Started
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Program Comparison -->
        <section id="programs" class="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
            <div class="container mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-4">Choose Your Path</h2>
                    <p class="text-xl text-gray-600 max-w-3xl mx-auto">Three comprehensive programs designed for different learning styles and career goals</p>
                </div>

                <div class="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    <!-- Program 1: Internshala Style -->
                    <div class="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-purple-200 hover:border-purple-500 transition-all duration-300 transform hover:scale-105">
                        <div class="bg-gradient-to-r from-purple-600 to-purple-800 p-6 text-white">
                            <h3 class="text-2xl font-black mb-2">Flexible Learning</h3>
                            <p class="text-purple-100 text-sm">Self-Paced Online</p>
                        </div>
                        <div class="p-8">
                            <div class="mb-6">
                                <div class="text-4xl font-black text-purple-600 mb-2">~8 Weeks</div>
                                <div class="text-gray-600 text-sm">Flexible Schedule</div>
                            </div>
                            <ul class="space-y-3 mb-8">
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-purple-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Complete online platform</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-purple-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">1:1 Doubt support</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-purple-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Unity 3D & C# fundamentals</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-purple-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Project-based learning</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-purple-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Certificate on completion</span>
                                </li>
                            </ul>
                            <a href="#contact" class="block w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 rounded-xl text-center transition-all">
                                Learn More
                            </a>
                        </div>
                    </div>

                    <!-- Program 2: Pantech Style -->
                    <div class="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-cyan-200 hover:border-cyan-500 transition-all duration-300 transform hover:scale-105 relative">
                        <div class="absolute top-4 right-4 bg-yellow-400 text-gray-900 px-4 py-2 rounded-full text-xs font-black uppercase">
                            Popular
                        </div>
                        <div class="bg-gradient-to-r from-cyan-600 to-cyan-800 p-6 text-white">
                            <h3 class="text-2xl font-black mb-2">Structured Training</h3>
                            <p class="text-cyan-100 text-sm">2 Months Intensive</p>
                        </div>
                        <div class="p-8">
                            <div class="mb-6">
                                <div class="text-4xl font-black text-cyan-600 mb-2">2 Months</div>
                                <div class="text-gray-600 text-sm">Fixed Schedule</div>
                            </div>
                            <ul class="space-y-3 mb-8">
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-cyan-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Live instructor-led sessions</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-cyan-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">AR/VR development focus</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-cyan-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Weekly assignments</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-cyan-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Capstone project</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-cyan-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Industry certification</span>
                                </li>
                            </ul>
                            <a href="#contact" class="block w-full bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-4 rounded-xl text-center transition-all">
                                Enroll Now
                            </a>
                        </div>
                    </div>

                    <!-- Program 3: Royal Cyber Style -->
                    <div class="bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-pink-200 hover:border-pink-500 transition-all duration-300 transform hover:scale-105">
                        <div class="bg-gradient-to-r from-pink-600 to-pink-800 p-6 text-white">
                            <h3 class="text-2xl font-black mb-2">Industry Intensive</h3>
                            <p class="text-pink-100 text-sm">Hybrid Mentorship</p>
                        </div>
                        <div class="p-8">
                            <div class="mb-6">
                                <div class="text-4xl font-black text-pink-600 mb-2">~4 Weeks</div>
                                <div class="text-gray-600 text-sm">Fast-Track</div>
                            </div>
                            <ul class="space-y-3 mb-8">
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-pink-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Industry mentoring</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-pink-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Real-world projects</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-pink-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Hybrid learning model</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-pink-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Portfolio building</span>
                                </li>
                                <li class="flex items-start">
                                    <i class="fas fa-check-circle text-pink-600 mt-1 mr-3"></i>
                                    <span class="text-gray-800">Placement assistance</span>
                                </li>
                            </ul>
                            <a href="#contact" class="block w-full bg-pink-600 hover:bg-pink-700 text-white font-bold py-4 rounded-xl text-center transition-all">
                                Apply Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Curriculum Overview -->
        <section class="py-20 bg-white">
            <div class="container mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-4">Master the Metaverse</h2>
                    <p class="text-xl text-gray-600 max-w-3xl mx-auto">Comprehensive curriculum covering Unity 3D, AR/VR development, and Mixed Reality</p>
                </div>

                <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
                    <!-- Unity 3D -->
                    <div class="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border-4 border-purple-300">
                        <div class="flex items-center mb-4">
                            <div class="w-16 h-16 bg-purple-600 text-white rounded-xl flex items-center justify-center text-2xl mr-4">
                                <i class="fas fa-cube"></i>
                            </div>
                            <h3 class="text-2xl font-black text-purple-900">Unity 3D Development</h3>
                        </div>
                        <ul class="space-y-3">
                            <li class="flex items-start">
                                <i class="fas fa-code text-purple-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">C# Programming fundamentals</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-gamepad text-purple-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">Game engine architecture</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-layer-group text-purple-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">3D modeling & animation</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-physics text-purple-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">Physics & collision systems</span>
                            </li>
                        </ul>
                    </div>

                    <!-- AR Development -->
                    <div class="bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-2xl p-8 border-4 border-cyan-300">
                        <div class="flex items-center mb-4">
                            <div class="w-16 h-16 bg-cyan-600 text-white rounded-xl flex items-center justify-center text-2xl mr-4">
                                <i class="fas fa-mobile-alt"></i>
                            </div>
                            <h3 class="text-2xl font-black text-cyan-900">AR Development</h3>
                        </div>
                        <ul class="space-y-3">
                            <li class="flex items-start">
                                <i class="fas fa-camera text-cyan-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">ARCore & ARKit integration</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-map-marker-alt text-cyan-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">Spatial mapping & tracking</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-qrcode text-cyan-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">Image & object recognition</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-hand-pointer text-cyan-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">Gesture-based interactions</span>
                            </li>
                        </ul>
                    </div>

                    <!-- VR Development -->
                    <div class="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-8 border-4 border-pink-300">
                        <div class="flex items-center mb-4">
                            <div class="w-16 h-16 bg-pink-600 text-white rounded-xl flex items-center justify-center text-2xl mr-4">
                                <i class="fas fa-vr-cardboard"></i>
                            </div>
                            <h3 class="text-2xl font-black text-pink-900">VR Development</h3>
                        </div>
                        <ul class="space-y-3">
                            <li class="flex items-start">
                                <i class="fas fa-headset text-pink-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">Oculus Quest & HTC Vive</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-user-astronaut text-pink-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">Immersive environments</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-hand-rock text-pink-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">Controller input handling</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-dizzy text-pink-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">Motion sickness optimization</span>
                            </li>
                        </ul>
                    </div>

                    <!-- Mixed Reality -->
                    <div class="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-2xl p-8 border-4 border-yellow-300">
                        <div class="flex items-center mb-4">
                            <div class="w-16 h-16 bg-yellow-600 text-white rounded-xl flex items-center justify-center text-2xl mr-4">
                                <i class="fas fa-magic"></i>
                            </div>
                            <h3 class="text-2xl font-black text-yellow-900">Mixed Reality</h3>
                        </div>
                        <ul class="space-y-3">
                            <li class="flex items-start">
                                <i class="fas fa-glasses text-yellow-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">HoloLens development</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-cube text-yellow-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">Spatial anchors & persistence</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-hand-paper text-yellow-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">Hand tracking interactions</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-voice text-yellow-600 mt-1 mr-3"></i>
                                <span class="text-gray-800">Voice commands integration</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- Career Paths -->
        <section class="py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-cyan-900 text-white">
            <div class="container mx-auto px-6">
                <div class="text-center mb-16">
                    <h2 class="text-4xl md:text-5xl font-black mb-4">Career Opportunities</h2>
                    <p class="text-xl text-purple-100 max-w-3xl mx-auto">AR/VR industry is booming. Launch your career in Extended Reality</p>
                </div>

                <div class="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
                    <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/20">
                        <div class="text-4xl mb-4"><i class="fas fa-gamepad"></i></div>
                        <h3 class="text-xl font-black mb-2">Game Developer</h3>
                        <p class="text-purple-100 text-sm">Create immersive VR games and experiences</p>
                    </div>
                    <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/20">
                        <div class="text-4xl mb-4"><i class="fas fa-mobile-alt"></i></div>
                        <h3 class="text-xl font-black mb-2">AR Developer</h3>
                        <p class="text-purple-100 text-sm">Build mobile AR applications and filters</p>
                    </div>
                    <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/20">
                        <div class="text-4xl mb-4"><i class="fas fa-cube"></i></div>
                        <h3 class="text-xl font-black mb-2">3D Artist</h3>
                        <p class="text-purple-100 text-sm">Design 3D models and environments</p>
                    </div>
                    <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/20">
                        <div class="text-4xl mb-4"><i class="fas fa-vr-cardboard"></i></div>
                        <h3 class="text-xl font-black mb-2">VR Specialist</h3>
                        <p class="text-purple-100 text-sm">Develop VR training simulations</p>
                    </div>
                    <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/20">
                        <div class="text-4xl mb-4"><i class="fas fa-code"></i></div>
                        <h3 class="text-xl font-black mb-2">Unity Developer</h3>
                        <p class="text-purple-100 text-sm">Build cross-platform Unity applications</p>
                    </div>
                    <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border-2 border-white/20">
                        <div class="text-4xl mb-4"><i class="fas fa-magic"></i></div>
                        <h3 class="text-xl font-black mb-2">MR Engineer</h3>
                        <p class="text-purple-100 text-sm">Create Mixed Reality experiences</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section id="contact" class="py-20 bg-white">
            <div class="container mx-auto px-6 text-center">
                <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-6">Ready to Enter the Metaverse?</h2>
                <p class="text-xl text-gray-600 max-w-3xl mx-auto mb-12">Join 500+ students who have transformed their careers with PassionBots AR/VR programs</p>
                
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="https://wa.me/919137361474?text=Hi!%20I'd%20like%20to%20enroll%20in%20AR/VR%20programs" target="_blank" class="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white font-black py-5 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl text-center">
                        <i class="fab fa-whatsapp mr-3"></i>Enroll via WhatsApp
                    </a>
                    <a href="mailto:info@passionbots.com" class="bg-transparent border-2 border-purple-600 text-purple-600 hover:bg-purple-600 hover:text-white font-black py-5 px-10 rounded-full text-lg transition-all duration-300 text-center">
                        <i class="fas fa-envelope mr-3"></i>Email Us
                    </a>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="bg-gray-900 text-white py-12">
            <div class="container mx-auto px-6">
                <div class="text-center">
                    <div class="text-3xl font-black mb-4">Passion<span class="text-cyan-400">Bots</span></div>
                    <p class="text-gray-400 mb-6">AR/VR Training Programs & Industry Internships</p>
                    <div class="flex justify-center space-x-6">
                        <a href="#" class="text-gray-400 hover:text-white transition-colors"><i class="fab fa-facebook text-2xl"></i></a>
                        <a href="#" class="text-gray-400 hover:text-white transition-colors"><i class="fab fa-instagram text-2xl"></i></a>
                        <a href="#" class="text-gray-400 hover:text-white transition-colors"><i class="fab fa-linkedin text-2xl"></i></a>
                        <a href="#" class="text-gray-400 hover:text-white transition-colors"><i class="fab fa-youtube text-2xl"></i></a>
                    </div>
                    <p class="text-gray-500 text-sm mt-8">© 2025 PassionBots. All rights reserved.</p>
                </div>
            </div>
        </footer>
    </body>
    </html>
  `)
})

// PassionBots K-12 STEM Labs Website
app.get('/k12-labs', (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>STEM Labs for Schools | Robotics, AI & IoT Labs | PassionBots K-12 Education</title>
        <meta name="description" content="Transform your school with future-ready STEM, Robotics, AI & IoT Labs. Complete setup, NEP 2020 aligned curriculum, teacher training. Trusted by 500+ schools across India.">
        <meta name="keywords" content="STEM lab for schools, robotics lab setup, AI lab for schools, IoT lab in education, school labs India, NEP 2020, CBSE robotics, K-12 STEM education">
        
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
        <script>
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  'pb-blue': '#1e40af',
                  'pb-cyan': '#06b6d4',
                  'pb-purple': '#7c3aed',
                  'pb-orange': '#ea580c',
                  'pb-green': '#059669'
                }
              }
            }
          }
        </script>
        <style>
          .gradient-bg {
            background: linear-gradient(135deg, #1e40af 0%, #7c3aed 100%);
          }
          .card-hover {
            transition: all 0.3s ease;
          }
          .card-hover:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          .float {
            animation: float 3s ease-in-out infinite;
          }
        </style>
    </head>
    <body class="bg-white text-gray-900">
        <!-- Navigation -->
        <nav class="fixed w-full top-0 z-50 bg-white/95 backdrop-blur-sm shadow-md">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex justify-between items-center h-20">
                    <div class="flex items-center space-x-3">
                        <i class="fas fa-robot text-4xl text-pb-blue"></i>
                        <div>
                            <div class="text-2xl font-black text-pb-blue">PassionBots</div>
                            <div class="text-xs text-gray-600">K-12 STEM Labs</div>
                        </div>
                    </div>
                    
                    <div class="hidden md:flex space-x-8">
                        <a href="#home" class="text-gray-700 hover:text-pb-blue font-semibold">Home</a>
                        <div class="relative group">
                            <button class="text-gray-700 hover:text-pb-blue font-semibold flex items-center">
                                Labs <i class="fas fa-chevron-down ml-1 text-xs"></i>
                            </button>
                            <div class="absolute top-full left-0 mt-2 w-56 bg-white shadow-xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                                <a href="#stem-lab" class="block px-4 py-3 hover:bg-blue-50 border-b">STEM Lab</a>
                                <a href="#robotics-lab" class="block px-4 py-3 hover:bg-blue-50 border-b">Robotics Lab</a>
                                <a href="#ai-iot-lab" class="block px-4 py-3 hover:bg-blue-50">AI & IoT Lab</a>
                            </div>
                        </div>
                        <a href="#curriculum" class="text-gray-700 hover:text-pb-blue font-semibold">Curriculum</a>
                        <a href="#benefits" class="text-gray-700 hover:text-pb-blue font-semibold">Benefits</a>
                        <a href="#gallery" class="text-gray-700 hover:text-pb-blue font-semibold">Gallery</a>
                        <a href="#contact" class="text-gray-700 hover:text-pb-blue font-semibold">Contact</a>
                    </div>
                    
                    <div class="flex items-center space-x-4">
                        <a href="#contact" class="hidden md:block bg-gradient-to-r from-pb-blue to-pb-purple text-white px-6 py-3 rounded-full font-bold hover:shadow-lg transition">
                            Book a Demo
                        </a>
                        <button class="md:hidden text-gray-700 text-2xl">
                            <i class="fas fa-bars"></i>
                        </button>
                    </div>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section id="home" class="pt-32 pb-20 gradient-bg text-white relative overflow-hidden">
            <div class="absolute inset-0 opacity-10">
                <div class="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
                <div class="absolute bottom-20 right-10 w-96 h-96 bg-cyan-300 rounded-full blur-3xl"></div>
            </div>
            
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <div class="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
                            <span class="text-sm font-semibold">🚀 NEP 2020 Aligned | CBSE & ICSE Approved</span>
                        </div>
                        
                        <h1 class="text-5xl md:text-6xl font-black mb-6 leading-tight">
                            Future-Ready STEM, Robotics & AI Labs for Schools
                        </h1>
                        
                        <p class="text-xl md:text-2xl text-blue-100 mb-8">
                            Empowering K-12 students with hands-on learning aligned to NEP 2020. Transform your school into a hub of innovation.
                        </p>
                        
                        <div class="flex flex-wrap gap-4">
                            <a href="#contact" class="bg-white text-pb-blue px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition transform hover:scale-105">
                                <i class="fas fa-calendar-check mr-2"></i>Book a Free Demo
                            </a>
                            <a href="#brochure" class="bg-white/20 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/30 transition">
                                <i class="fas fa-download mr-2"></i>Download Brochure
                            </a>
                        </div>
                        
                        <div class="grid grid-cols-3 gap-6 mt-12">
                            <div>
                                <div class="text-4xl font-black text-cyan-300">500+</div>
                                <div class="text-sm text-blue-100">Schools Trust Us</div>
                            </div>
                            <div>
                                <div class="text-4xl font-black text-cyan-300">50K+</div>
                                <div class="text-sm text-blue-100">Students Trained</div>
                            </div>
                            <div>
                                <div class="text-4xl font-black text-cyan-300">100%</div>
                                <div class="text-sm text-blue-100">NEP 2020 Aligned</div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="relative">
                        <div class="float">
                            <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop" 
                                 alt="Students in STEM Lab" 
                                 class="rounded-2xl shadow-2xl">
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Trust Indicators -->
        <section class="py-12 bg-gray-100">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-8">
                    <p class="text-gray-600 font-semibold">TRUSTED BY LEADING SCHOOLS ACROSS INDIA</p>
                </div>
                <div class="grid grid-cols-2 md:grid-cols-5 gap-8 items-center">
                    <div class="text-center">
                        <div class="text-3xl font-bold text-pb-blue">CBSE</div>
                        <div class="text-sm text-gray-600">Approved</div>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl font-bold text-pb-purple">ICSE</div>
                        <div class="text-sm text-gray-600">Certified</div>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl font-bold text-pb-green">State Board</div>
                        <div class="text-sm text-gray-600">Compatible</div>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl font-bold text-pb-orange">NEP 2020</div>
                        <div class="text-sm text-gray-600">Aligned</div>
                    </div>
                    <div class="text-center">
                        <div class="text-3xl font-bold text-pb-cyan">ISO Certified</div>
                        <div class="text-sm text-gray-600">Quality Assured</div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Lab Offerings -->
        <section class="py-20 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-16">
                    <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-4">
                        Complete Lab Solutions for <span class="text-pb-blue">Future-Ready Education</span>
                    </h2>
                    <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                        From STEM fundamentals to advanced AI & IoT - comprehensive lab setups with curriculum, training, and ongoing support
                    </p>
                </div>
                
                <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <!-- STEM Lab Card -->
                    <div class="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8 card-hover border-2 border-blue-200">
                        <div class="w-16 h-16 bg-pb-blue rounded-xl flex items-center justify-center mb-6">
                            <i class="fas fa-flask text-3xl text-white"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">STEM Lab</h3>
                        <p class="text-gray-600 mb-6">Science, Technology, Engineering & Math experiments with hands-on activities</p>
                        <ul class="space-y-2 mb-6">
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-blue mr-2 mt-1"></i>
                                <span class="text-sm">Physics & Chemistry Kits</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-blue mr-2 mt-1"></i>
                                <span class="text-sm">Math Models & Puzzles</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-blue mr-2 mt-1"></i>
                                <span class="text-sm">Engineering Projects</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-blue mr-2 mt-1"></i>
                                <span class="text-sm">Coding Basics (Scratch)</span>
                            </li>
                        </ul>
                        <a href="#stem-lab" class="text-pb-blue font-bold hover:underline">Learn More →</a>
                    </div>
                    
                    <!-- Robotics Lab Card -->
                    <div class="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 card-hover border-2 border-purple-200">
                        <div class="w-16 h-16 bg-pb-purple rounded-xl flex items-center justify-center mb-6">
                            <i class="fas fa-robot text-3xl text-white"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">Robotics Lab</h3>
                        <p class="text-gray-600 mb-6">Build, program, and control robots with Arduino, sensors & motors</p>
                        <ul class="space-y-2 mb-6">
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-purple mr-2 mt-1"></i>
                                <span class="text-sm">Arduino & Raspberry Pi</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-purple mr-2 mt-1"></i>
                                <span class="text-sm">Sensors & Actuators</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-purple mr-2 mt-1"></i>
                                <span class="text-sm">Line Follower, Robotic Arm</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-purple mr-2 mt-1"></i>
                                <span class="text-sm">Python & Arduino IDE</span>
                            </li>
                        </ul>
                        <a href="#robotics-lab" class="text-pb-purple font-bold hover:underline">Learn More →</a>
                    </div>
                    
                    <!-- AI Lab Card -->
                    <div class="bg-gradient-to-br from-orange-50 to-red-50 rounded-2xl p-8 card-hover border-2 border-orange-200">
                        <div class="w-16 h-16 bg-pb-orange rounded-xl flex items-center justify-center mb-6">
                            <i class="fas fa-brain text-3xl text-white"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">AI Lab</h3>
                        <p class="text-gray-600 mb-6">Machine Learning, Computer Vision, and AI-powered projects</p>
                        <ul class="space-y-2 mb-6">
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-orange mr-2 mt-1"></i>
                                <span class="text-sm">Python for AI/ML</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-orange mr-2 mt-1"></i>
                                <span class="text-sm">Face Recognition</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-orange mr-2 mt-1"></i>
                                <span class="text-sm">Chatbot Development</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-orange mr-2 mt-1"></i>
                                <span class="text-sm">AI Tools & Frameworks</span>
                            </li>
                        </ul>
                        <a href="#ai-iot-lab" class="text-pb-orange font-bold hover:underline">Learn More →</a>
                    </div>
                    
                    <!-- IoT Lab Card -->
                    <div class="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 card-hover border-2 border-green-200">
                        <div class="w-16 h-16 bg-pb-green rounded-xl flex items-center justify-center mb-6">
                            <i class="fas fa-network-wired text-3xl text-white"></i>
                        </div>
                        <h3 class="text-2xl font-bold text-gray-900 mb-4">IoT Lab</h3>
                        <p class="text-gray-600 mb-6">Connect devices, sensors & cloud platforms for smart solutions</p>
                        <ul class="space-y-2 mb-6">
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-green mr-2 mt-1"></i>
                                <span class="text-sm">ESP32 & NodeMCU</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-green mr-2 mt-1"></i>
                                <span class="text-sm">Smart Home Projects</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-green mr-2 mt-1"></i>
                                <span class="text-sm">Cloud Integration</span>
                            </li>
                            <li class="flex items-start">
                                <i class="fas fa-check-circle text-pb-green mr-2 mt-1"></i>
                                <span class="text-sm">Weather Monitoring</span>
                            </li>
                        </ul>
                        <a href="#ai-iot-lab" class="text-pb-green font-bold hover:underline">Learn More →</a>
                    </div>
                </div>
            </div>
        </section>

        <!-- About PassionBots -->
        <section id="about" class="py-20 bg-gray-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 class="text-4xl font-black text-gray-900 mb-6">
                            About <span class="text-pb-blue">PassionBots</span>
                        </h2>
                        <p class="text-lg text-gray-700 mb-6">
                            PassionBots is India's leading provider of STEM, Robotics, AI, and IoT lab solutions for K-12 schools. We empower schools to deliver world-class experiential learning aligned with NEP 2020 and CBSE Skill Education guidelines.
                        </p>
                        <div class="space-y-4 mb-8">
                            <div class="flex items-start">
                                <div class="w-12 h-12 bg-pb-blue rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                    <i class="fas fa-bullseye text-white text-xl"></i>
                                </div>
                                <div>
                                    <h4 class="font-bold text-lg text-gray-900">Our Mission</h4>
                                    <p class="text-gray-600">Transform education through hands-on STEM learning that prepares students for the future of work</p>
                                </div>
                            </div>
                            <div class="flex items-start">
                                <div class="w-12 h-12 bg-pb-purple rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                    <i class="fas fa-eye text-white text-xl"></i>
                                </div>
                                <div>
                                    <h4 class="font-bold text-lg text-gray-900">Our Vision</h4>
                                    <p class="text-gray-600">Every school in India equipped with future-ready labs fostering innovation and creativity</p>
                                </div>
                            </div>
                            <div class="flex items-start">
                                <div class="w-12 h-12 bg-pb-green rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                    <i class="fas fa-certificate text-white text-xl"></i>
                                </div>
                                <div>
                                    <h4 class="font-bold text-lg text-gray-900">NEP 2020 Alignment</h4>
                                    <p class="text-gray-600">100% aligned with National Education Policy 2020 and CBSE Skill Subject guidelines</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div>
                        <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop" 
                             alt="Students learning robotics" 
                             class="rounded-2xl shadow-xl">
                    </div>
                </div>
            </div>
        </section>

        <!-- Book Demo Section -->
        <section id="contact" class="py-20 bg-gradient-to-br from-blue-50 to-purple-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-12">
                    <div class="inline-block bg-pb-blue/10 px-6 py-2 rounded-full mb-4">
                        <span class="text-pb-blue font-bold">📅 Schedule Your Visit</span>
                    </div>
                    <h2 class="text-4xl md:text-5xl font-black text-gray-900 mb-4">
                        Book a <span class="text-pb-blue">Free Demo</span>
                    </h2>
                    <p class="text-xl text-gray-600 max-w-3xl mx-auto">
                        See our labs in action! Schedule a free demo session and discover how PassionBots can transform your school.
                    </p>
                </div>

                <div class="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    <!-- Calendar & Time Selection -->
                    <div class="bg-white rounded-2xl shadow-xl p-8">
                        <h3 class="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                            <i class="fas fa-calendar-alt text-pb-blue mr-3"></i>
                            Select Date & Time
                        </h3>
                        
                        <!-- Calendar -->
                        <div id="calendar" class="mb-6">
                            <div class="flex items-center justify-between mb-4">
                                <button id="prevMonth" class="p-2 hover:bg-gray-100 rounded-lg">
                                    <i class="fas fa-chevron-left text-gray-600"></i>
                                </button>
                                <div id="currentMonth" class="text-lg font-bold text-gray-900"></div>
                                <button id="nextMonth" class="p-2 hover:bg-gray-100 rounded-lg">
                                    <i class="fas fa-chevron-right text-gray-600"></i>
                                </button>
                            </div>
                            
                            <div class="grid grid-cols-7 gap-2 mb-2">
                                <div class="text-center text-xs font-semibold text-gray-500 py-2">Sun</div>
                                <div class="text-center text-xs font-semibold text-gray-500 py-2">Mon</div>
                                <div class="text-center text-xs font-semibold text-gray-500 py-2">Tue</div>
                                <div class="text-center text-xs font-semibold text-gray-500 py-2">Wed</div>
                                <div class="text-center text-xs font-semibold text-gray-500 py-2">Thu</div>
                                <div class="text-center text-xs font-semibold text-gray-500 py-2">Fri</div>
                                <div class="text-center text-xs font-semibold text-gray-500 py-2">Sat</div>
                            </div>
                            
                            <div id="calendarDays" class="grid grid-cols-7 gap-2"></div>
                        </div>
                        
                        <!-- Time Slots -->
                        <div id="timeSlots" class="mb-6">
                            <h4 class="font-bold text-gray-900 mb-3">Available Time Slots</h4>
                            <div class="grid grid-cols-2 gap-3">
                                <button class="time-slot p-3 border-2 border-gray-200 rounded-lg hover:border-pb-blue hover:bg-pb-blue/5 transition" data-time="10:00 AM">
                                    <i class="fas fa-clock text-pb-blue mr-2"></i>10:00 AM
                                </button>
                                <button class="time-slot p-3 border-2 border-gray-200 rounded-lg hover:border-pb-blue hover:bg-pb-blue/5 transition" data-time="11:00 AM">
                                    <i class="fas fa-clock text-pb-blue mr-2"></i>11:00 AM
                                </button>
                                <button class="time-slot p-3 border-2 border-gray-200 rounded-lg hover:border-pb-blue hover:bg-pb-blue/5 transition" data-time="02:00 PM">
                                    <i class="fas fa-clock text-pb-blue mr-2"></i>02:00 PM
                                </button>
                                <button class="time-slot p-3 border-2 border-gray-200 rounded-lg hover:border-pb-blue hover:bg-pb-blue/5 transition" data-time="03:00 PM">
                                    <i class="fas fa-clock text-pb-blue mr-2"></i>03:00 PM
                                </button>
                                <button class="time-slot p-3 border-2 border-gray-200 rounded-lg hover:border-pb-blue hover:bg-pb-blue/5 transition" data-time="04:00 PM">
                                    <i class="fas fa-clock text-pb-blue mr-2"></i>04:00 PM
                                </button>
                                <button class="time-slot p-3 border-2 border-gray-200 rounded-lg hover:border-pb-blue hover:bg-pb-blue/5 transition" data-time="05:00 PM">
                                    <i class="fas fa-clock text-pb-blue mr-2"></i>05:00 PM
                                </button>
                            </div>
                        </div>
                        
                        <!-- Selected DateTime Display -->
                        <div id="selectedDateTime" class="bg-gradient-to-r from-pb-blue to-pb-purple text-white p-4 rounded-xl text-center hidden">
                            <div class="font-bold mb-1">Selected Slot</div>
                            <div id="displayDateTime" class="text-lg"></div>
                        </div>
                    </div>

                    <!-- School Details Form -->
                    <div class="bg-white rounded-2xl shadow-xl p-8">
                        <h3 class="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                            <i class="fas fa-school text-pb-purple mr-3"></i>
                            School Details
                        </h3>
                        
                        <form id="demoBookingForm" class="space-y-4">
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">School Name *</label>
                                <input type="text" name="schoolName" required 
                                       class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-pb-blue focus:outline-none" 
                                       placeholder="Enter school name">
                            </div>
                            
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-semibold text-gray-700 mb-2">Board *</label>
                                    <select name="board" required 
                                            class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-pb-blue focus:outline-none">
                                        <option value="">Select Board</option>
                                        <option value="CBSE">CBSE</option>
                                        <option value="ICSE">ICSE</option>
                                        <option value="State Board">State Board</option>
                                        <option value="IB">IB (International)</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-semibold text-gray-700 mb-2">Student Strength *</label>
                                    <input type="number" name="studentStrength" required 
                                           class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-pb-blue focus:outline-none" 
                                           placeholder="e.g., 500">
                                </div>
                            </div>
                            
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Contact Person Name *</label>
                                <input type="text" name="contactPerson" required 
                                       class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-pb-blue focus:outline-none" 
                                       placeholder="Principal / Coordinator name">
                            </div>
                            
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Designation *</label>
                                <select name="designation" required 
                                        class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-pb-blue focus:outline-none">
                                    <option value="">Select Designation</option>
                                    <option value="Principal">Principal</option>
                                    <option value="Vice Principal">Vice Principal</option>
                                    <option value="Head of Department">Head of Department</option>
                                    <option value="STEM Coordinator">STEM Coordinator</option>
                                    <option value="IT Head">IT Head</option>
                                    <option value="Administrator">Administrator</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            
                            <div class="grid grid-cols-2 gap-4">
                                <div>
                                    <label class="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                                    <input type="email" name="email" required 
                                           class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-pb-blue focus:outline-none" 
                                           placeholder="school@example.com">
                                </div>
                                
                                <div>
                                    <label class="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
                                    <input type="tel" name="phone" required 
                                           class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-pb-blue focus:outline-none" 
                                           placeholder="+91 XXXXXXXXXX">
                                </div>
                            </div>
                            
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">City & State *</label>
                                <input type="text" name="location" required 
                                       class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-pb-blue focus:outline-none" 
                                       placeholder="e.g., Mumbai, Maharashtra">
                            </div>
                            
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Interested Labs *</label>
                                <div class="grid grid-cols-2 gap-3">
                                    <label class="flex items-center space-x-2 cursor-pointer">
                                        <input type="checkbox" name="labs" value="STEM Lab" class="w-5 h-5 text-pb-blue rounded">
                                        <span class="text-sm">STEM Lab</span>
                                    </label>
                                    <label class="flex items-center space-x-2 cursor-pointer">
                                        <input type="checkbox" name="labs" value="Robotics Lab" class="w-5 h-5 text-pb-blue rounded">
                                        <span class="text-sm">Robotics Lab</span>
                                    </label>
                                    <label class="flex items-center space-x-2 cursor-pointer">
                                        <input type="checkbox" name="labs" value="AI Lab" class="w-5 h-5 text-pb-blue rounded">
                                        <span class="text-sm">AI Lab</span>
                                    </label>
                                    <label class="flex items-center space-x-2 cursor-pointer">
                                        <input type="checkbox" name="labs" value="IoT Lab" class="w-5 h-5 text-pb-blue rounded">
                                        <span class="text-sm">IoT Lab</span>
                                    </label>
                                </div>
                            </div>
                            
                            <div>
                                <label class="block text-sm font-semibold text-gray-700 mb-2">Additional Notes</label>
                                <textarea name="notes" rows="3" 
                                          class="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-pb-blue focus:outline-none" 
                                          placeholder="Any specific requirements or questions..."></textarea>
                            </div>
                            
                            <input type="hidden" name="selectedDate" id="formSelectedDate">
                            <input type="hidden" name="selectedTime" id="formSelectedTime">
                            
                            <button type="submit" id="submitDemo" 
                                    class="w-full bg-gradient-to-r from-pb-blue to-pb-purple text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl transition transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                                    disabled>
                                <i class="fas fa-calendar-check mr-2"></i>
                                Schedule Demo & Get Google Meet Link
                            </button>
                        </form>
                        
                        <!-- Success Message -->
                        <div id="successMessage" class="hidden mt-6 bg-green-50 border-2 border-green-200 rounded-xl p-6">
                            <div class="flex items-start">
                                <i class="fas fa-check-circle text-green-500 text-3xl mr-4"></i>
                                <div>
                                    <h4 class="font-bold text-green-900 text-lg mb-2">Demo Scheduled Successfully! 🎉</h4>
                                    <p class="text-green-700 mb-3">We've sent confirmation email with:</p>
                                    <div class="bg-white p-4 rounded-lg mb-3">
                                        <div class="flex items-center mb-2">
                                            <i class="fas fa-video text-pb-blue mr-2"></i>
                                            <span class="font-semibold">Google Meet Link:</span>
                                        </div>
                                        <a id="meetLink" href="#" target="_blank" 
                                           class="text-pb-blue hover:underline text-sm break-all"></a>
                                    </div>
                                    <p class="text-green-700 text-sm">
                                        <i class="fas fa-envelope mr-2"></i>
                                        Check your email for calendar invite and meeting details.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Contact Info -->
                <div class="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                    <div class="text-center">
                        <div class="w-16 h-16 bg-pb-blue rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-phone text-white text-2xl"></i>
                        </div>
                        <h4 class="font-bold text-gray-900 mb-2">Call Us</h4>
                        <a href="tel:+919137361474" class="text-pb-blue hover:underline">+91 91373 61474</a>
                    </div>
                    
                    <div class="text-center">
                        <div class="w-16 h-16 bg-pb-purple rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fas fa-envelope text-white text-2xl"></i>
                        </div>
                        <h4 class="font-bold text-gray-900 mb-2">Email Us</h4>
                        <a href="mailto:sales@passionbots.in" class="text-pb-blue hover:underline">sales@passionbots.in</a>
                    </div>
                    
                    <div class="text-center">
                        <div class="w-16 h-16 bg-pb-green rounded-full flex items-center justify-center mx-auto mb-4">
                            <i class="fab fa-whatsapp text-white text-2xl"></i>
                        </div>
                        <h4 class="font-bold text-gray-900 mb-2">WhatsApp</h4>
                        <a href="https://wa.me/919137361474?text=Hi!%20I%27d%20like%20to%20schedule%20a%20demo%20for%20K-12%20STEM%20Labs." 
                           target="_blank" class="text-pb-blue hover:underline">Chat Now</a>
                    </div>
                </div>
            </div>
        </section>

        <script>
            // Calendar & Booking System
            let currentDate = new Date();
            let selectedDate = null;
            let selectedTime = null;
            
            // Month names
            const monthNames = ["January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"];
            
            // Render calendar
            function renderCalendar() {
                const year = currentDate.getFullYear();
                const month = currentDate.getMonth();
                
                document.getElementById('currentMonth').textContent = 
                    monthNames[month] + ' ' + year;
                
                const firstDay = new Date(year, month, 1).getDay();
                const daysInMonth = new Date(year, month + 1, 0).getDate();
                const today = new Date();
                
                let daysHTML = '';
                
                // Empty cells before first day
                for (let i = 0; i < firstDay; i++) {
                    daysHTML += '<div class="p-3"></div>';
                }
                
                // Days of month
                for (let day = 1; day <= daysInMonth; day++) {
                    const dateObj = new Date(year, month, day);
                    const isPast = dateObj < today.setHours(0,0,0,0);
                    const isWeekend = dateObj.getDay() === 0 || dateObj.getDay() === 6;
                    const dateString = dateObj.toDateString();
                    
                    let classes = 'calendar-day p-3 text-center rounded-lg cursor-pointer transition ';
                    if (isPast) {
                        classes += 'text-gray-300 cursor-not-allowed';
                    } else if (isWeekend) {
                        classes += 'text-gray-400 bg-gray-100';
                    } else {
                        classes += 'hover:bg-pb-blue hover:text-white';
                    }
                    
                    if (selectedDate === dateString) {
                        classes += ' bg-pb-blue text-white font-bold';
                    }
                    
                    daysHTML += '<div class="' + classes + '" data-date="' + dateString + '" ' + 
                        (isPast ? 'data-disabled="true"' : '') + '>' + day + '</div>';
                }
                
                document.getElementById('calendarDays').innerHTML = daysHTML;
                
                // Add click handlers
                document.querySelectorAll('.calendar-day').forEach(dayEl => {
                    if (!dayEl.dataset.disabled) {
                        dayEl.addEventListener('click', function() {
                            selectedDate = this.dataset.date;
                            renderCalendar();
                            updateSubmitButton();
                            updateSelectedDateTime();
                        });
                    }
                });
            }
            
            // Time slot selection
            document.querySelectorAll('.time-slot').forEach(slot => {
                slot.addEventListener('click', function() {
                    document.querySelectorAll('.time-slot').forEach(s => {
                        s.classList.remove('bg-pb-blue', 'text-white', 'border-pb-blue');
                        s.classList.add('border-gray-200');
                    });
                    
                    this.classList.add('bg-pb-blue', 'text-white', 'border-pb-blue');
                    this.classList.remove('border-gray-200');
                    
                    selectedTime = this.dataset.time;
                    updateSubmitButton();
                    updateSelectedDateTime();
                });
            });
            
            // Update submit button state
            function updateSubmitButton() {
                const submitBtn = document.getElementById('submitDemo');
                if (selectedDate && selectedTime) {
                    submitBtn.disabled = false;
                    document.getElementById('formSelectedDate').value = selectedDate;
                    document.getElementById('formSelectedTime').value = selectedTime;
                } else {
                    submitBtn.disabled = true;
                }
            }
            
            // Update selected datetime display
            function updateSelectedDateTime() {
                const display = document.getElementById('selectedDateTime');
                if (selectedDate && selectedTime) {
                    const dateObj = new Date(selectedDate);
                    const formattedDate = dateObj.toLocaleDateString('en-IN', { 
                        weekday: 'short', 
                        day: 'numeric', 
                        month: 'short', 
                        year: 'numeric' 
                    });
                    document.getElementById('displayDateTime').textContent = 
                        formattedDate + ' at ' + selectedTime;
                    display.classList.remove('hidden');
                } else {
                    display.classList.add('hidden');
                }
            }
            
            // Month navigation
            document.getElementById('prevMonth').addEventListener('click', function() {
                currentDate.setMonth(currentDate.getMonth() - 1);
                renderCalendar();
            });
            
            document.getElementById('nextMonth').addEventListener('click', function() {
                currentDate.setMonth(currentDate.getMonth() + 1);
                renderCalendar();
            });
            
            // Form submission
            document.getElementById('demoBookingForm').addEventListener('submit', async function(e) {
                e.preventDefault();
                
                const submitBtn = document.getElementById('submitDemo');
                const originalText = submitBtn.innerHTML;
                
                // Show loading state
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Scheduling Demo...';
                
                const formData = new FormData(this);
                const data = {};
                
                // Collect form data
                for (let [key, value] of formData.entries()) {
                    if (key === 'labs') {
                        if (!data.labs) data.labs = [];
                        data.labs.push(value);
                    } else {
                        data[key] = value;
                    }
                }
                
                try {
                    // Call backend API
                    const response = await fetch('/api/book-demo', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(data)
                    });
                    
                    const result = await response.json();
                    
                    if (result.success) {
                        // Show success message with actual Google Meet link
                        document.getElementById('meetLink').href = result.data.meetLink;
                        document.getElementById('meetLink').textContent = result.data.meetLink;
                        document.getElementById('successMessage').classList.remove('hidden');
                        document.getElementById('demoBookingForm').parentElement.classList.add('hidden');
                        
                        // Scroll to success message
                        document.getElementById('successMessage').scrollIntoView({ behavior: 'smooth', block: 'center' });
                    } else {
                        alert('Error: ' + result.message);
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalText;
                    }
                } catch (error) {
                    console.error('Error booking demo:', error);
                    alert('Failed to schedule demo. Please try again or contact us directly.');
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                }
            });
            
            // Initialize calendar
            renderCalendar();
        </script>

        <!-- Footer -->
        <footer class="bg-gray-900 text-white py-12">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center">
                    <div class="flex items-center justify-center space-x-3 mb-4">
                        <i class="fas fa-robot text-4xl text-pb-cyan"></i>
                        <div class="text-2xl font-black">PassionBots K-12 Labs</div>
                    </div>
                    <p class="text-gray-400 mb-6">Building Future-Ready Schools Across India</p>
                    <div class="flex justify-center space-x-6">
                        <a href="tel:+919137361474" class="text-gray-400 hover:text-white transition">
                            <i class="fas fa-phone mr-2"></i>+91 91373 61474
                        </a>
                        <a href="mailto:sales@passionbots.in" class="text-gray-400 hover:text-white transition">
                            <i class="fas fa-envelope mr-2"></i>sales@passionbots.in
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    </body>
    </html>
  `)
})

export default app
