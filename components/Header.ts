export function createHeader(): string {
  return `
    <header id="header" class="fixed top-0 w-full bg-white/90 backdrop-blur-md shadow-lg z-50 transition-all duration-300">
      <nav class="container-custom">
        <div class="flex items-center justify-between h-16 md:h-20">
          <!-- Logo -->
          <div class="flex items-center">
            <h1 class="text-2xl md:text-3xl font-bold text-gray-900">
              AI-<span class="text-blue-600">Genesix</span>
            </h1>
          </div>
          
          <!-- Navigation Desktop -->
          <div class="hidden md:flex items-center space-x-8">
            <a href="#accueil" class="nav-link">Accueil</a>
            <a href="#about" class="nav-link">À propos</a>
            <a href="#services" class="nav-link">Services</a>
            <a href="#portfolio" class="nav-link">Portfolio</a>
            <a href="#contact" class="nav-link">Contact</a>
          </div>
          
          <!-- CTA Button -->
          <div class="hidden md:block">
            <a href="#contact" class="btn-primary">
              Commencer
            </a>
          </div>
          
          <!-- Mobile Menu Button -->
          <button id="mobile-menu-btn" class="md:hidden p-2 rounded-lg hover:bg-gray-100">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
        
        <!-- Mobile Menu -->
        <div id="mobile-menu" class="hidden md:hidden border-t border-gray-200">
          <div class="py-4 space-y-4">
            <a href="#accueil" class="block px-4 py-2 text-gray-700 hover:text-blue-600">Accueil</a>
            <a href="#about" class="block px-4 py-2 text-gray-700 hover:text-blue-600">À propos</a>
            <a href="#services" class="block px-4 py-2 text-gray-700 hover:text-blue-600">Services</a>
            <a href="#portfolio" class="block px-4 py-2 text-gray-700 hover:text-blue-600">Portfolio</a>
            <a href="#contact" class="block px-4 py-2 text-gray-700 hover:text-blue-600">Contact</a>
            <div class="px-4 pt-2">
              <a href="#contact" class="btn-primary block text-center">Commencer</a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  `;
}

export function initHeaderEvents(): void {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }
  
  // Smooth scroll pour les liens de navigation
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href')!);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
      // Fermer le menu mobile après clic
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
      }
    });
  });
}