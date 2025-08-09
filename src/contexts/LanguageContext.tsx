import { TextQuote } from 'lucide-react';
import React, { createContext, useContext, useState } from 'react';

type Language = 'id' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  id: {
    // Navigation
    about: 'Tentang',
    menu: 'Menu',
    gallery: 'Galeri',
    testimonials: 'Testimoni',
    contact: 'Kontak',
    
    // Hero Section
    heroTitle: 'Rasakan Hangatnya Cerita  di Setiap Cangkir',
    heroSubtitle: 'Kopi bukan sekadar minuman, tapi jembatan antara hati dan waktu.',
    heroButton: 'Lihat Menu',

    // About Section
    aboutTitle: 'Tentang KopiNusa',
    aboutDescription: 'Kami adalah kedai kopi lokal yang lahir dari kecintaan terhadap biji kopi nusantara. Setiap seduhan adalah cerita-cerita tentang petani, tentang proses, dan tentang pertemuan antar manusia.',
    aboutFeature1: 'Biji kopi pilihan dari petani Lokal',
    aboutFeature2: 'Proses seduh yang penuh perhatian',
    aboutFeature3: 'Suasana hangat untuk berbagi cerita',

    // Menu
    menuTitle: 'Menu Kami',
    menuSubtitle: 'Dari kopi klasik hingga kreasi khas kami',
    
    // Menu Items
    espresso: 'Espresso',
    espressoDesc: 'Seduhan murni dari biji kopi pilihan dengan rasa yang kuat dan aroma yang memukau',
    cappuccino: 'Cappuccino',
    cappuccinoDesc: 'Perpaduan sempurna espresso dengan susu steamed dan foam yang lembut',
    kopiTubruk: 'Kopi Tubruk',
    kopiTubrukDesc: 'Kopi tradisional Indonesia yang diseduh dengan cara tubruk, kaya rasa dan nostalgia',
    esKopiGulaAren: 'Es Kopi Gula Aren',
    esKopiGulaArenDesc: 'Kopi dingin dengan sentuhan manis gula aren yang alami dan menyegarkan',
    kopiSusuRempah: 'Kopi Susu Rempah',
    kopiSusuRempahDesc: 'Kreasi khas kami dengan sentuhan rempah nusantara yang hangat dan aromatik',

    // Gallery
    galleryTitle: 'Galeri Suasana',
    gallerySubtitle: 'Temukan kehangatan dari tiap sudut ruangan dan senyuman pelanggan kami',

    // Gallery Images
    galleryImage1Alt: 'Interior kedai kopi yang nyaman',
    galleryImage1Title: 'Suasana Hangat',
    galleryImage2Alt: 'Latte art yang indah',
    galleryImage2Title: 'Seni dalam Secangkir',
    galleryImage3Alt: 'Barista sedang menyeduh kopi',
    galleryImage3Title: 'Keahlian Barista',
    galleryImage4Alt: 'Pelanggan yang bahagia',
    galleryImage4Title: 'Senyuman Pelanggan',

     // Testimonials
    testimonialsTitle: 'Apa Kata Mereka',
    testimonial1Quote: 'Tempat yang selalu membuatku ingin pulang.',
    testimonial1Author: 'Sari, Pelanggan Setia',
    testimonial2Quote: 'Rasa kopinya seperti pelukan di pagi hari.',
    testimonial2Author: 'Budi, Penulis',
    testimonial3Quote: 'Di sini, aku menemukan keheningan dan inspirasi.',
    testimonial3Author: 'Maya, Desainer',

    // Contact Section
    contactTitle: 'Kunjungi Kami',
    contactSubtitle: 'Kami ingin mendengar dari Anda! Apakah Anda memiliki pertanyaan, umpan balik, atau hanya ingin menyapa, jangan ragu untuk menghubungi kami.',
    contactAddress: 'Jl. Kenangan No.7, Kota Kopi, Indonesia',
    contactHours: 'Setiap Hari: 08:00 – 22:00 WIB',

  },

  en: {
    // Navigation
    about: 'About',
    menu: 'Menu',
    gallery: 'Gallery',
    testimonials: 'Testimonials',
    contact: 'Contact',

    // Hero Section
    heroTitle: 'Experience the warmth of stories in every cup',
    heroSubtitle: 'Coffe is not just a drink, but a bridge between hearts and time.',
    heroButton: 'View Menu',

    // About Section
    aboutTitle: 'About KopiNusa',
    aboutDescription: 'We are a local coffe shop born from a Love for Indonesian coffe beans. Every brew is a story-about farmers, about processes, and about human connections.',
    aboutFeature1: 'Selected coffee beans from local farmers',
    aboutFeature2: 'Carefully brewed processes',
    aboutFeature3: 'Warm atmosphere to share stories',
    
    // Menu
    menuTitle: 'Our Menu',
    menuSubtitle: 'From classic coffee to our signature creations',
    
    // Menu Items
    espresso: 'Espresso',
    espressoDesc: 'Pure brew from selected coffee beans with strong taste and captivating aroma',
    cappuccino: 'Cappuccino',
    cappuccinoDesc: 'Perfect blend of espresso with steamed milk and smooth foam',
    kopiTubruk: 'Traditional Indonesian Coffee',
    kopiTubrukDesc: 'Traditional Indonesian coffee brewed the tubruk way, rich in flavor and nostalgia',
    esKopiGulaAren: 'Iced Coffee with Palm Sugar',
    esKopiGulaArenDesc: 'Cold coffee with natural palm sugar sweetness that refreshes',
    kopiSusuRempah: 'Spiced Milk Coffee',
    kopiSusuRempahDesc: 'Our signature creation with warm and aromatic Indonesian spices',

    // Gallery
    galleryTitle: 'Gallery Atmosphere',
    gallerySubtitle: 'Discover the warmth of every corner and the smiles of our customers',

    // Gallery Images
    galleryImage1Alt: 'Cozy coffee shop interior',
    galleryImage1Title: 'Warm Ambience',
    galleryImage2Alt: 'Beautiful latte art',
    galleryImage2Title: 'Art in a Cup',
    galleryImage3Alt: 'Barista brewing coffee',
    galleryImage3Title: 'Barista’s Expertise',
    galleryImage4Alt: 'Happy customers',
    galleryImage4Title: 'Customer Smiles',

    // Testimonials
    testimonialsTitle: 'What They Say',
    testimonial1Quote: 'A place that always makes me want to come back home.',
    testimonial1Author: 'Sari, Loyal Customer',
    testimonial2Quote: 'The taste of the coffee feels like a hug in the morning.',
    testimonial2Author: 'Budi, Writer',
    testimonial3Quote: 'Here, I found silence and inspiration.',
    testimonial3Author: 'Maya, Designer',

    // Contact Section
    contactTitle: 'Get in Touch',
    contactSubtitle: 'We would love to hear from you! Whether you have a question, feedback, or just want to say hello, feel free to reach out.',
    contactAddress: '123 Coffee Street, Jakarta, Indonesia',
    contactHours: 'Open Daily: 08:00 AM - 10:00 PM',

  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('id');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['id']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};