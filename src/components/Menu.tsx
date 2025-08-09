import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

const menuItems = [
  {
    nameKey: "espresso",
    descriptionKey: "espressoDesc",
    price: "15K"
  },
  {
    nameKey: "cappuccino", 
    descriptionKey: "cappuccinoDesc",
    price: "22K"
  },
  {
    nameKey: "kopiTubruk",
    descriptionKey: "kopiTubrukDesc",
    price: "12K"
  },
  {
    nameKey: "esKopiGulaAren",
    descriptionKey: "esKopiGulaArenDesc",
    price: "18K"
  },
  {
    nameKey: "kopiSusuRempah",
    descriptionKey: "kopiSusuRempahDesc",
    price: "20K"
  }
];

const Menu = () => {
  const { t } = useLanguage();
  
  return (
    <section id="menu" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-primary mb-4">
            {t('menuTitle')}
          </h2>
          <p className="font-raleway text-lg text-muted-foreground max-w-2xl mx-auto">
            {t('menuSubtitle')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {menuItems.map((item, index) => (
            <Card key={index} className="bg-card hover:shadow-lg transition-all duration-300 transform hover:-translate-y-2">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="font-playfair text-xl font-semibold text-primary">
                    {t(item.nameKey)}
                  </h3>
                  <span className="font-raleway text-lg font-bold text-accent">
                    {item.price}
                  </span>
                </div>
                <p className="font-inter text-muted-foreground leading-relaxed">
                  {t(item.descriptionKey)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;