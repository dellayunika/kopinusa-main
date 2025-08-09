import interiorImage from "@/assets/interior.jpg";
import latteArtImage from "@/assets/latte-art.jpg";
import baristaImage from "@/assets/barista-brewing.jpg";
import customersImage from "@/assets/happy-customers.jpg";
import { useLanguage } from "@/contexts/LanguageContext";

const Gallery = () => {
  const { t } = useLanguage();

  const galleryImages = [
    {
      src: interiorImage,
      alt: t('galleryImage1Alt'),
      title: t('galleryImage1Title')
    },
    {
      src: latteArtImage,
      alt: t('galleryImage2Alt'),
      title: t('galleryImage2Title')
    },
    {
      src: baristaImage,
      alt: t('galleryImage3Alt'),
      title: t('galleryImage3Title')
    },
    {
      src: customersImage,
      alt: t('galleryImage4Alt'),
      title: t('galleryImage4Title')
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
            {t('galleryTitle')}
          </h2>
          <p className="font-raleway text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('gallerySubtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleryImages.map((image, index) => (
            <div 
              key={index} 
              className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <img 
                src={image.src} 
                alt={image.alt}
                className="w-full h-64 md:h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-6 left-6">
                  <h3 className="font-playfair text-xl font-semibold text-primary-foreground">
                    {image.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
