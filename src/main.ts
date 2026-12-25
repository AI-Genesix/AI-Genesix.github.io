import './style.css'
import { createHeader, initHeaderEvents } from '../components/Header'

// Ajout des styles pour les liens de navigation
const additionalStyles = `
<style>
  .nav-link {
    @apply text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative;
  }
  
  .nav-link:hover::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    right: 0;
    height: 2px;
    background-color: theme('colors.blue.600');
  }
</style>
`;

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  ${additionalStyles}
  ${createHeader()}
  
  <main>
    <!-- Section temporaire pour tester -->
    <section id="accueil" class="pt-20 min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div class="container-custom section-padding">
        <div class="text-center">
          <h1 class="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Bienvenue chez <span class="text-blue-600">AI-Genesix</span>
          </h1>
          <p class="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Solutions d'intelligence artificielle innovantes pour transformer votre entreprise
          </p>
          <div class="space-x-4">
            <a href="#services" class="btn-primary">Découvrir nos services</a>
            <a href="#about" class="btn-secondary">En savoir plus</a>
          </div>
        </div>
      </div>
    </section>
    
    <!-- Sections temporaires pour tester la navigation -->
    <section id="about" class="section-padding bg-white">
      <div class="container-custom text-center">
        <h2 class="text-3xl font-bold text-gray-900 mb-4">À propos</h2>
        <p class="text-gray-600">Section À propos - à développer</p>
      </div>
    </section>
    
    <section id="services" class="section-padding bg-gray-50">
      <div class="container-custom text-center">
        <h2 class="text-3xl font-bold text-gray-900 mb-4">Services</h2>
        <p class="text-gray-600">Section Services - à développer</p>
      </div>
    </section>
    
    <section id="portfolio" class="section-padding bg-white">
      <div class="container-custom text-center">
        <h2 class="text-3xl font-bold text-gray-900 mb-4">Portfolio</h2>
        <p class="text-gray-600">Section Portfolio - à développer</p>
      </div>
    </section>
    
    <section id="contact" class="section-padding bg-blue-600 text-white">
      <div class="container-custom text-center">
        <h2 class="text-3xl font-bold mb-4">Contact</h2>
        <p>Section Contact - à développer</p>
      </div>
    </section>
  </main>
`;

// Initialisation des événements
initHeaderEvents();
