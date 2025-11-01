import './style.css';

const app = document.querySelector('#app');

app.innerHTML = `
  <!-- Navigation -->
  <nav class="fixed w-full top-0 z-50 glass-effect shadow-sm">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16 md:h-20">
        <div class="flex items-center space-x-2">
          <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-xl">W</span>
          </div>
          <span class="text-xl md:text-2xl font-bold text-gray-800">WTW Solutions</span>
        </div>
        
        <div class="hidden md:flex items-center space-x-8">
          <a href="#features" class="text-gray-700 hover:text-primary-600 transition-colors font-medium">Features</a>
          <a href="#benefits" class="text-gray-700 hover:text-primary-600 transition-colors font-medium">Benefits</a>
          <a href="#how-it-works" class="text-gray-700 hover:text-primary-600 transition-colors font-medium">How It Works</a>
          <a href="#testimonials" class="text-gray-700 hover:text-primary-600 transition-colors font-medium">Testimonials</a>
          <a href="#contact" class="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-all shadow-md hover:shadow-lg font-medium">Contact Us</a>
        </div>
        
        <button id="mobile-menu-btn" class="md:hidden p-2 rounded-lg hover:bg-gray-100">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>
    </div>
    
    <!-- Mobile Menu -->
    <div id="mobile-menu" class="hidden md:hidden bg-white border-t">
      <div class="px-4 py-4 space-y-3">
        <a href="#features" class="block text-gray-700 hover:text-primary-600 py-2 font-medium">Features</a>
        <a href="#benefits" class="block text-gray-700 hover:text-primary-600 py-2 font-medium">Benefits</a>
        <a href="#how-it-works" class="block text-gray-700 hover:text-primary-600 py-2 font-medium">How It Works</a>
        <a href="#testimonials" class="block text-gray-700 hover:text-primary-600 py-2 font-medium">Testimonials</a>
        <a href="#contact" class="block bg-primary-600 text-white px-6 py-2 rounded-lg text-center hover:bg-primary-700 transition-all font-medium">Contact Us</a>
      </div>
    </div>
  </nav>

  <!-- Hero Section -->
  <section class="relative pt-24 md:pt-32 pb-16 md:pb-24 gradient-bg overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-2 gap-12 items-center">
        <div class="animate-slide-up">
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Smarter Waste, <span class="text-primary-600">Cleaner Cities</span>
          </h1>
          <p class="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed">
            Revolutionizing waste management through affordable, IoT-powered smart bins that optimize collection, reduce pollution, and empower waste workers.
          </p>
          <div class="flex flex-col sm:flex-row gap-4">
            <button class="bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl font-semibold text-lg transform hover:scale-105">
              📅 Book a Demo
            </button>
            <button class="bg-secondary-600 text-white px-8 py-4 rounded-lg hover:bg-secondary-700 transition-all shadow-lg hover:shadow-xl font-semibold text-lg transform hover:scale-105">
              🤝 Partner with Us
            </button>
          </div>
          <div class="mt-8 flex flex-wrap gap-6 text-sm text-gray-600">
            <div class="flex items-center space-x-2">
              <span class="text-2xl">✓</span>
              <span>Real-time Monitoring</span>
            </div>
            <div class="flex items-center space-x-2">
              <span class="text-2xl">✓</span>
              <span>AI-Powered Analytics</span>
            </div>
            <div class="flex items-center space-x-2">
              <span class="text-2xl">✓</span>
              <span>Cost Reduction</span>
            </div>
          </div>
        </div>
        
        <div class="relative animate-float hidden md:block">
          <div class="bg-white rounded-2xl shadow-2xl p-6 transform hover:scale-105 transition-transform">
            <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-xl p-8">
              <div class="grid grid-cols-2 gap-4 mb-6">
                <div class="bg-white rounded-lg p-4 shadow-md text-center">
                  <div class="text-3xl mb-2">🗑️</div>
                  <div class="text-sm text-gray-600">Smart Bins</div>
                  <div class="text-2xl font-bold text-primary-600">500+</div>
                </div>
                <div class="bg-white rounded-lg p-4 shadow-md text-center">
                  <div class="text-3xl mb-2">🏙️</div>
                  <div class="text-sm text-gray-600">Cities</div>
                  <div class="text-2xl font-bold text-secondary-600">12</div>
                </div>
                <div class="bg-white rounded-lg p-4 shadow-md text-center">
                  <div class="text-3xl mb-2">📊</div>
                  <div class="text-sm text-gray-600">Data Points</div>
                  <div class="text-2xl font-bold text-primary-600">10M+</div>
                </div>
                <div class="bg-white rounded-lg p-4 shadow-md text-center">
                  <div class="text-3xl mb-2">💰</div>
                  <div class="text-sm text-gray-600">Cost Saved</div>
                  <div class="text-2xl font-bold text-secondary-600">40%</div>
                </div>
              </div>
              <div class="bg-white rounded-lg p-4 shadow-md">
                <div class="flex items-center justify-between mb-2">
                  <span class="text-sm font-medium text-gray-700">Fill Level</span>
                  <span class="text-sm font-bold text-primary-600">78%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div class="bg-gradient-to-r from-primary-500 to-primary-600 h-2 rounded-full" style="width: 78%"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Decorative Elements -->
    <div class="absolute top-0 right-0 w-64 h-64 bg-primary-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
    <div class="absolute bottom-0 left-0 w-64 h-64 bg-secondary-200 rounded-full filter blur-3xl opacity-20 -z-10"></div>
  </section>

  <!-- Features Section -->
  <section id="features" class="py-16 md:py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Innovative <span class="text-primary-600">Features</span>
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Cutting-edge technology designed to transform urban waste management
        </p>
      </div>
      
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div class="feature-card bg-gradient-to-br from-primary-50 to-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
          <div class="w-14 h-14 bg-primary-600 rounded-lg flex items-center justify-center mb-4 text-3xl">
            📡
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">Real-time Monitoring</h3>
          <p class="text-gray-600 leading-relaxed">
            Track bin fill levels, temperature, and location in real-time through our cloud-based dashboard.
          </p>
        </div>
        
        <div class="feature-card bg-gradient-to-br from-secondary-50 to-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
          <div class="w-14 h-14 bg-secondary-600 rounded-lg flex items-center justify-center mb-4 text-3xl">
            🤖
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">AI Waste Sorting</h3>
          <p class="text-gray-600 leading-relaxed">
            Automated waste categorization using machine learning to improve recycling rates.
          </p>
        </div>
        
        <div class="feature-card bg-gradient-to-br from-primary-50 to-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
          <div class="w-14 h-14 bg-primary-600 rounded-lg flex items-center justify-center mb-4 text-3xl">
            🗺️
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">Route Optimization</h3>
          <p class="text-gray-600 leading-relaxed">
            Reduce collection costs by up to 40% with intelligent route planning and scheduling.
          </p>
        </div>
        
        <div class="feature-card bg-gradient-to-br from-secondary-50 to-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all transform hover:-translate-y-2">
          <div class="w-14 h-14 bg-secondary-600 rounded-lg flex items-center justify-center mb-4 text-3xl">
            👷
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-3">Worker Empowerment</h3>
          <p class="text-gray-600 leading-relaxed">
            Digital tools and safety features that enhance the working conditions of waste collectors.
          </p>
        </div>
      </div>
    </div>
  </section>

  <!-- Benefits Section -->
  <section id="benefits" class="py-16 md:py-24 gradient-bg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Measurable <span class="text-primary-600">Benefits</span>
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Transform your city with data-driven waste management
        </p>
      </div>
      
      <div class="grid md:grid-cols-2 gap-8">
        <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all">
          <div class="flex items-start space-x-4">
            <div class="text-5xl">🌆</div>
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">Cleaner Cities</h3>
              <p class="text-gray-600 leading-relaxed mb-4">
                Prevent overflow and littering with proactive collection schedules based on actual fill levels.
              </p>
              <div class="flex items-center space-x-2 text-primary-600 font-semibold">
                <span>85% reduction in overflow incidents</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all">
          <div class="flex items-start space-x-4">
            <div class="text-5xl">💵</div>
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">Lower Municipal Costs</h3>
              <p class="text-gray-600 leading-relaxed mb-4">
                Optimize collection routes and frequency to reduce fuel consumption and operational expenses.
              </p>
              <div class="flex items-center space-x-2 text-secondary-600 font-semibold">
                <span>40% cost savings on average</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all">
          <div class="flex items-start space-x-4">
            <div class="text-5xl">📈</div>
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">Data-Driven Decisions</h3>
              <p class="text-gray-600 leading-relaxed mb-4">
                Access comprehensive analytics to understand waste patterns and make informed policy decisions.
              </p>
              <div class="flex items-center space-x-2 text-primary-600 font-semibold">
                <span>Real-time insights & reports</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all">
          <div class="flex items-start space-x-4">
            <div class="text-5xl">🛡️</div>
            <div>
              <h3 class="text-2xl font-bold text-gray-900 mb-3">Safer Work Environment</h3>
              <p class="text-gray-600 leading-relaxed mb-4">
                Protect waste workers with smart routing, hazard alerts, and improved working conditions.
              </p>
              <div class="flex items-center space-x-2 text-secondary-600 font-semibold">
                <span>60% fewer workplace incidents</span>
                <span>→</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- How It Works Section -->
  <section id="how-it-works" class="py-16 md:py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          How It <span class="text-primary-600">Works</span>
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Simple, seamless, and scalable waste management solution
        </p>
      </div>
      
      <div class="grid md:grid-cols-4 gap-8 relative">
        <!-- Connection Line (hidden on mobile) -->
        <div class="hidden md:block absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-primary-200 via-secondary-200 to-primary-200" style="margin: 0 10%;"></div>
        
        <div class="text-center relative">
          <div class="w-20 h-20 mx-auto bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mb-6 text-4xl shadow-lg relative z-10">
            🗑️
          </div>
          <div class="bg-primary-50 rounded-lg p-6">
            <h3 class="text-xl font-bold text-gray-900 mb-3">1. Smart Bin</h3>
            <p class="text-gray-600 leading-relaxed">
              IoT sensors monitor fill levels, temperature, and waste composition
            </p>
          </div>
        </div>
        
        <div class="text-center relative">
          <div class="w-20 h-20 mx-auto bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center mb-6 text-4xl shadow-lg relative z-10">
            ☁️
          </div>
          <div class="bg-secondary-50 rounded-lg p-6">
            <h3 class="text-xl font-bold text-gray-900 mb-3">2. Cloud Processing</h3>
            <p class="text-gray-600 leading-relaxed">
              Data transmitted securely to cloud for real-time analysis and storage
            </p>
          </div>
        </div>
        
        <div class="text-center relative">
          <div class="w-20 h-20 mx-auto bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center mb-6 text-4xl shadow-lg relative z-10">
            📊
          </div>
          <div class="bg-primary-50 rounded-lg p-6">
            <h3 class="text-xl font-bold text-gray-900 mb-3">3. Dashboard</h3>
            <p class="text-gray-600 leading-relaxed">
              Visualize insights, trends, and alerts on intuitive management dashboard
            </p>
          </div>
        </div>
        
        <div class="text-center relative">
          <div class="w-20 h-20 mx-auto bg-gradient-to-br from-secondary-500 to-secondary-600 rounded-full flex items-center justify-center mb-6 text-4xl shadow-lg relative z-10">
            ⚡
          </div>
          <div class="bg-secondary-50 rounded-lg p-6">
            <h3 class="text-xl font-bold text-gray-900 mb-3">4. Smart Action</h3>
            <p class="text-gray-600 leading-relaxed">
              Optimized collection routes and schedules dispatched to waste crews
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Testimonials Section -->
  <section id="testimonials" class="py-16 md:py-24 gradient-bg">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          What Our <span class="text-primary-600">Partners Say</span>
        </h2>
        <p class="text-lg text-gray-600 max-w-2xl mx-auto">
          Trusted by municipalities and organizations across the country
        </p>
      </div>
      
      <div class="grid md:grid-cols-3 gap-8">
        <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all">
          <div class="flex items-center mb-4">
            <div class="text-yellow-400 text-2xl">⭐⭐⭐⭐⭐</div>
          </div>
          <p class="text-gray-700 leading-relaxed mb-6 italic">
            "WTW Solutions has transformed our waste management operations. We've seen a 45% reduction in costs and significantly cleaner streets. The real-time monitoring is a game-changer."
          </p>
          <div class="flex items-center">
            <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-2xl mr-4">
              👤
            </div>
            <div>
              <div class="font-bold text-gray-900">Rajesh Kumar</div>
              <div class="text-sm text-gray-600">Municipal Commissioner, Pune</div>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all">
          <div class="flex items-center mb-4">
            <div class="text-yellow-400 text-2xl">⭐⭐⭐⭐⭐</div>
          </div>
          <p class="text-gray-700 leading-relaxed mb-6 italic">
            "The AI waste sorting feature has helped us improve our recycling rates dramatically. The platform is user-friendly and the support team is exceptional."
          </p>
          <div class="flex items-center">
            <div class="w-12 h-12 bg-secondary-100 rounded-full flex items-center justify-center text-2xl mr-4">
              👤
            </div>
            <div>
              <div class="font-bold text-gray-900">Priya Sharma</div>
              <div class="text-sm text-gray-600">Environmental Officer, Bengaluru</div>
            </div>
          </div>
        </div>
        
        <div class="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all">
          <div class="flex items-center mb-4">
            <div class="text-yellow-400 text-2xl">⭐⭐⭐⭐⭐</div>
          </div>
          <p class="text-gray-700 leading-relaxed mb-6 italic">
            "As a waste collection supervisor, the optimized routing and worker safety features have made our jobs easier and safer. This technology truly empowers frontline workers."
          </p>
          <div class="flex items-center">
            <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-2xl mr-4">
              👤
            </div>
            <div>
              <div class="font-bold text-gray-900">Arjun Patel</div>
              <div class="text-sm text-gray-600">Collection Supervisor, Ahmedabad</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CTA Section -->
  <section class="py-16 md:py-24 bg-gradient-to-br from-primary-600 to-secondary-600 text-white">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
        Ready to Transform Your City?
      </h2>
      <p class="text-lg md:text-xl mb-8 opacity-90">
        Join the cities leading the way in sustainable waste management
      </p>
      <div class="flex flex-col sm:flex-row gap-4 justify-center">
        <button class="bg-white text-primary-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl font-semibold text-lg transform hover:scale-105">
          💼 Get a Quote
        </button>
        <button class="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg hover:bg-white hover:text-primary-600 transition-all shadow-lg hover:shadow-xl font-semibold text-lg transform hover:scale-105">
          📥 Download Brochure
        </button>
      </div>
    </div>
  </section>

  <!-- Contact Section -->
  <section id="contact" class="py-16 md:py-24 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-2 gap-12">
        <div>
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Get in <span class="text-primary-600">Touch</span>
          </h2>
          <p class="text-lg text-gray-600 mb-8 leading-relaxed">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
          
          <div class="space-y-6">
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                📧
              </div>
              <div>
                <div class="font-semibold text-gray-900 mb-1">Email</div>
                <a href="mailto:info@wtwsolutions.com" class="text-primary-600 hover:text-primary-700">info@wtwsolutions.com</a>
              </div>
            </div>
            
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                📞
              </div>
              <div>
                <div class="font-semibold text-gray-900 mb-1">Phone</div>
                <a href="tel:+911234567890" class="text-secondary-600 hover:text-secondary-700">+91 123 456 7890</a>
              </div>
            </div>
            
            <div class="flex items-start space-x-4">
              <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                📍
              </div>
              <div>
                <div class="font-semibold text-gray-900 mb-1">Address</div>
                <p class="text-gray-600">Innovation Hub, Tech Park<br>Bengaluru, Karnataka 560001</p>
              </div>
            </div>
          </div>
          
          <div class="mt-8">
            <div class="font-semibold text-gray-900 mb-4">Follow Us</div>
            <div class="flex space-x-4">
              <a href="#" class="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center text-white hover:bg-primary-700 transition-colors text-xl">
                in
              </a>
              <a href="#" class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-white hover:opacity-90 transition-opacity text-xl">
                📷
              </a>
              <a href="#" class="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center text-white hover:bg-gray-800 transition-colors text-xl">
                𝕏
              </a>
            </div>
          </div>
        </div>
        
        <div class="bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-8 shadow-lg">
          <form id="contact-form" class="space-y-6">
            <div>
              <label for="name" class="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input 
                type="text" 
                id="name" 
                name="name"
                required
                class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                placeholder="John Doe"
              >
            </div>
            
            <div>
              <label for="email" class="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                id="email" 
                name="email"
                required
                class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                placeholder="john@example.com"
              >
            </div>
            
            <div>
              <label for="organization" class="block text-sm font-semibold text-gray-700 mb-2">Organization</label>
              <input 
                type="text" 
                id="organization" 
                name="organization"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
                placeholder="City Municipality"
              >
            </div>
            
            <div>
              <label for="message" class="block text-sm font-semibold text-gray-700 mb-2">Message</label>
              <textarea 
                id="message" 
                name="message"
                required
                rows="4"
                class="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all resize-none"
                placeholder="Tell us about your waste management needs..."
              ></textarea>
            </div>
            
            <button 
              type="submit"
              class="w-full bg-primary-600 text-white px-8 py-4 rounded-lg hover:bg-primary-700 transition-all shadow-lg hover:shadow-xl font-semibold text-lg transform hover:scale-105"
            >
              Send Message 📨
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>

  <!-- Newsletter Section -->
  <section class="py-16 bg-gray-50">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h3 class="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
        Stay Updated
      </h3>
      <p class="text-gray-600 mb-8">
        Subscribe to our newsletter for the latest insights on smart waste management
      </p>
      <form id="newsletter-form" class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
        <input 
          type="email" 
          placeholder="Enter your email"
          required
          class="flex-1 px-6 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
        >
        <button 
          type="submit"
          class="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-all shadow-md hover:shadow-lg font-semibold whitespace-nowrap"
        >
          Subscribe
        </button>
      </form>
    </div>
  </section>

  <!-- Footer -->
  <footer class="bg-gray-900 text-white py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid md:grid-cols-4 gap-8 mb-8">
        <div>
          <div class="flex items-center space-x-2 mb-4">
            <div class="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-xl">W</span>
            </div>
            <span class="text-xl font-bold">WTW Solutions</span>
          </div>
          <p class="text-gray-400 text-sm leading-relaxed">
            Transforming waste management through innovative IoT technology for cleaner, smarter cities.
          </p>
        </div>
        
        <div>
          <h4 class="font-semibold mb-4">Product</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li><a href="#features" class="hover:text-primary-400 transition-colors">Features</a></li>
            <li><a href="#benefits" class="hover:text-primary-400 transition-colors">Benefits</a></li>
            <li><a href="#how-it-works" class="hover:text-primary-400 transition-colors">How It Works</a></li>
            <li><a href="#" class="hover:text-primary-400 transition-colors">Pricing</a></li>
          </ul>
        </div>
        
        <div>
          <h4 class="font-semibold mb-4">Company</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li><a href="#" class="hover:text-primary-400 transition-colors">About Us</a></li>
            <li><a href="#" class="hover:text-primary-400 transition-colors">Careers</a></li>
            <li><a href="#" class="hover:text-primary-400 transition-colors">Blog</a></li>
            <li><a href="#contact" class="hover:text-primary-400 transition-colors">Contact</a></li>
          </ul>
        </div>
        
        <div>
          <h4 class="font-semibold mb-4">Legal</h4>
          <ul class="space-y-2 text-sm text-gray-400">
            <li><a href="#" class="hover:text-primary-400 transition-colors">Privacy Policy</a></li>
            <li><a href="#" class="hover:text-primary-400 transition-colors">Terms of Service</a></li>
            <li><a href="#" class="hover:text-primary-400 transition-colors">Cookie Policy</a></li>
          </ul>
        </div>
      </div>
      
      <div class="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>© 2025 WTW Solutions. All rights reserved.</p>
        <p class="mt-2 md:mt-0">Made with 💚 for a cleaner future</p>
      </div>
    </div>
  </footer>
`;

// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when clicking on a link
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Contact form handling
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const formData = new FormData(contactForm);
  const data = Object.fromEntries(formData);
  
  alert('Thank you for your message! We will get back to you soon.');
  contactForm.reset();
});

// Newsletter form handling
const newsletterForm = document.getElementById('newsletter-form');
newsletterForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const email = e.target.querySelector('input[type="email"]').value;
  
  alert(`Thank you for subscribing with ${email}! You'll receive our latest updates.`);
  newsletterForm.reset();
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-slide-up');
    }
  });
}, observerOptions);

document.querySelectorAll('.feature-card, section > div > div').forEach(el => {
  observer.observe(el);
});

// Add scroll-to-top button functionality
let scrollButton = document.createElement('button');
scrollButton.innerHTML = '↑';
scrollButton.className = 'fixed bottom-8 right-8 w-12 h-12 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-all transform hover:scale-110 z-50 hidden';
scrollButton.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
document.body.appendChild(scrollButton);

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    scrollButton.classList.remove('hidden');
  } else {
    scrollButton.classList.add('hidden');
  }
});
