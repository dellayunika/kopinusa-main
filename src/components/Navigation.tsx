import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="font-playfair text-2xl font-bold text-primary">
            KopiNusa
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-raleway text-foreground hover:text-accent transition-colors"
            >
              {language === 'id' ? 'Beranda' : 'Home'}
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="font-raleway text-foreground hover:text-accent transition-colors"
            >
              {t('about')}
            </button>
            <button 
              onClick={() => scrollToSection('menu')}
              className="font-raleway text-foreground hover:text-accent transition-colors"
            >
              {t('menu')}
            </button>
            <button 
              onClick={() => scrollToSection('gallery')}
              className="font-raleway text-foreground hover:text-accent transition-colors"
            >
              {t('gallery')}
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="font-raleway text-foreground hover:text-accent transition-colors"
            >
              {t('contact')}
            </button>
            
            {/* Language Toggle */}
            <div className="flex items-center space-x-2 ml-4">
              <Button
                variant={language === 'id' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setLanguage('id')}
                className="text-xs"
              >
                IND
              </Button>
              <Button
                variant={language === 'en' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setLanguage('en')}
                className="text-xs"
              >
                ENG
              </Button>
            </div>
          </div>
          
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </Button>
        </div>
        
        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-2">
              <button 
                onClick={() => {window.scrollTo({ top: 0, behavior: 'smooth' }); setIsOpen(false);}}
                className="font-raleway text-foreground hover:text-accent transition-colors py-2 text-left"
              >
                {language === 'id' ? 'Beranda' : 'Home'}
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="font-raleway text-foreground hover:text-accent transition-colors py-2 text-left"
              >
                {t('about')}
              </button>
              <button 
                onClick={() => scrollToSection('menu')}
                className="font-raleway text-foreground hover:text-accent transition-colors py-2 text-left"
              >
                {t('menu')}
              </button>
              <button 
                onClick={() => scrollToSection('gallery')}
                className="font-raleway text-foreground hover:text-accent transition-colors py-2 text-left"
              >
                {t('gallery')}
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="font-raleway text-foreground hover:text-accent transition-colors py-2 text-left"
              >
                {t('contact')}
              </button>
              
              {/* Mobile Language Toggle */}
              <div className="flex items-center space-x-2 pt-4 border-t border-border">
                <span className="text-sm text-muted-foreground">Language:</span>
                <Button
                  variant={language === 'id' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setLanguage('id')}
                  className="text-xs"
                >
                  IND
                </Button>
                <Button
                  variant={language === 'en' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setLanguage('en')}
                  className="text-xs"
                >
                  ENG
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;