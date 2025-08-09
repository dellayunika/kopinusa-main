import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-coffee.jpg";
import { useLanguage } from "@/contexts/LanguageContext";


function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 hero-gradient opacity-75"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="font-playfair text-4xl sm:text-5xl lg:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
           {t('heroTitle')}
        </h1>
        <p className="font-raleway text-lg sm:text-xl lg:text-2xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          {t('heroSubtitle')}
        </p>
        <Button
          size="lg"
          className="font-raleway text-lg px-8 py-4 bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-lg transform hover:scale-105 transition-all duration-300"
          onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
        >
          {t('heroButton')}
        </Button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 center transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary-foreground/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}


export default Hero;