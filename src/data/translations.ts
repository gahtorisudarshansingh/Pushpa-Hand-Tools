/**
 * PUSHPA HAND TOOLS — Multi-Language Copy Dictionary (EN / HI / PA Ready)
 * -------------------------------------------------------------------------
 * English is primary. Hindi (हिन्दी) and Punjabi (ਪੰਜਾਬੀ) copy is wired for
 * key navigation, hero, and CTA surfaces, ready to expand section-by-section.
 */

export type LanguageCode = 'en' | 'hi' | 'pa';
export type AudienceMode = 'b2c' | 'b2b';

export interface CopyBundle {
  nav: {
    home: string;
    products: string;
    whyPushpa: string;
    b2b: string;
    reviews: string;
    contact: string;
    getQuote: string;
    forYou: string;
    forBusiness: string;
  };
  hero: {
    b2cEyebrow: string;
    b2cHeadline: string;
    b2cSubtext: string;
    b2cPrimaryCta: string;
    b2cSecondaryCta: string;
    b2bEyebrow: string;
    b2bHeadline: string;
    b2bSubtext: string;
    b2bPrimaryCta: string;
    b2bSecondaryCta: string;
  };
  trustStrip: string[];
}

export const TRANSLATIONS: Record<LanguageCode, CopyBundle> = {
  en: {
    nav: {
      home: 'Home',
      products: 'Products',
      whyPushpa: 'Why Pushpa',
      b2b: 'B2B & Dealers',
      reviews: 'Reviews',
      contact: 'Contact',
      getQuote: 'Get Quote',
      forYou: 'For You',
      forBusiness: 'For Business',
    },
    hero: {
      b2cEyebrow: 'Forged in Jalandhar, Punjab · Est. 1990',
      b2cHeadline: 'Strike True. Build Strong.',
      b2cSubtext:
        'Drop-forged high-carbon steel hammers and precision hand tools built for lifelong balance, corrosion resistance, and zero-slip comfort — straight from India’s hand-tool capital to your workshop.',
      b2cPrimaryCta: 'Explore Tools',
      b2cSecondaryCta: 'Order on WhatsApp',
      b2bEyebrow: 'Direct Jalandhar Manufacturer · GST & IEC Registered',
      b2bHeadline: 'Forged in Punjab. Trusted Worldwide.',
      b2bSubtext:
        'Factory-direct wholesale supply of Cross Pein, Ball Peen, Sledge, and Machinist hammers plus 75+ industrial SKUs. Full GST invoicing, OEM branding, and reliable Pan-India & export dispatch.',
      b2bPrimaryCta: 'Request Bulk Quote',
      b2bSecondaryCta: 'Download Catalogue',
    },
    trustStrip: [
      'Made in India (Jalandhar)',
      'GST Invoice Ready',
      'Bulk & OEM Supply',
      'Pan-India & Export Delivery',
    ],
  },
  hi: {
    nav: {
      home: 'होम',
      products: 'उत्पाद',
      whyPushpa: 'पुष्पा क्यों',
      b2b: 'थोक व डीलर',
      reviews: 'समीक्षाएं',
      contact: 'संपर्क',
      getQuote: 'कोटेशन लें',
      forYou: 'आपके लिए',
      forBusiness: 'बिज़नेस के लिए',
    },
    hero: {
      b2cEyebrow: 'जालंधर, पंजाब में निर्मित · स्थापना 1990',
      b2cHeadline: 'सटीक प्रहार। मज़बूत निर्माण।',
      b2cSubtext:
        'जालंधर की ड्रॉप-फोर्ज्ड स्टील हथौड़ियाँ और प्रीमियम हैंड टूल्स — जंग-रोधी कोटिंग, बेहतरीन ग्रिप और लंबे टिकाऊपन के साथ सीधे आपके घर व वर्कशॉप के लिए।',
      b2cPrimaryCta: 'टूल्स देखें',
      b2cSecondaryCta: 'WhatsApp पर ऑर्डर करें',
      b2bEyebrow: 'सीधा जालंधर निर्माता · GST और निर्यात पंजीकृत',
      b2bHeadline: 'पंजाब में निर्मित। विश्वभर में विश्वसनीय।',
      b2bSubtext:
        'क्रॉस पीन, बॉल पीन, स्लेज और मशीनिस्ट हथौड़ों सहित 75+ इंडस्ट्रियल टूल्स की थोक आपूर्ति। GST बिल, OEM ब्रांडिंग और पूरे भारत व निर्यात डिलीवरी।',
      b2bPrimaryCta: 'थोक कोटेशन मांगें',
      b2bSecondaryCta: 'कैटलॉग डाउनलोड करें',
    },
    trustStrip: [
      'मेड इन इंडिया (जालंधर)',
      'GST इनवॉइस उपलब्ध',
      'थोक व OEM सप्लाई',
      'पैन-इंडिया व एक्सपोर्ट डिलीवरी',
    ],
  },
  pa: {
    nav: {
      home: 'ਮੁੱਖ ਪੰਨਾ',
      products: 'ਉਤਪਾਦ',
      whyPushpa: 'ਪੁਸ਼ਪਾ ਕਿਉਂ',
      b2b: 'ਥੋਕ ਤੇ ਡੀਲਰ',
      reviews: 'ਸਮੀਖਿਆਵਾਂ',
      contact: 'ਸੰਪਰਕ',
      getQuote: 'ਕੋਟੇਸ਼ਨ ਲਓ',
      forYou: 'ਤੁਹਾਡੇ ਲਈ',
      forBusiness: 'ਕਾਰੋਬਾਰ ਲਈ',
    },
    hero: {
      b2cEyebrow: 'ਜਲੰਧਰ, ਪੰਜਾਬ ਵਿੱਚ ਬਣਿਆ · ਸਥਾਪਨਾ 1990',
      b2cHeadline: 'ਸਟੀਕ ਵਾਰ। ਮਜ਼ਬੂਤ ਉਸਾਰੀ।',
      b2cSubtext:
        'ਜਲੰਧਰ ਦੇ ਡ੍ਰੌਪ-ਫੋਰਜਡ ਸਟੀਲ ਹਥੌੜੇ ਅਤੇ ਮਿਆਰੀ ਹੈਂਡ ਟੂਲ — ਜੰਗ-ਰੋਧੀ ਕੋਟਿੰਗ, ਆਰਾਮਦਾਇਕ ਗ੍ਰਿਪ ਅਤੇ ਭਰੋਸੇਮੰਦ ਮਜ਼ਬੂਤੀ ਤੁਹਾਡੀ ਵਰਕਸ਼ਾਪ ਲਈ।',
      b2cPrimaryCta: 'ਟੂਲ ਵੇਖੋ',
      b2cSecondaryCta: 'WhatsApp ਤੇ ਆਰਡਰ ਕਰੋ',
      b2bEyebrow: 'ਸਿੱਧਾ ਜਲੰਧਰ ਨਿਰਮਾਤਾ · GST ਅਤੇ ਐਕਸਪੋਰਟ ਰਜਿਸਟਰਡ',
      b2bHeadline: 'ਪੰਜਾਬ ਵਿੱਚ ਬਣਿਆ। ਦੁਨੀਆ ਭਰ ਵਿੱਚ ਭਰੋਸੇਮੰਦ।',
      b2bSubtext:
        'ਕ੍ਰਾਸ ਪੀਨ, ਬਾਲ ਪੀਨ, ਸਲੇਜ ਅਤੇ ਮਸ਼ੀਨਿਸਟ ਹਥੌੜਿਆਂ ਸਮੇਤ 75+ ਉਦਯੋਗਿਕ ਟੂਲਜ਼ ਦੀ ਥੋਕ ਸਪਲਾਈ। GST ਬਿੱਲ, OEM ਬ੍ਰਾਂਡਿੰਗ ਅਤੇ ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ ਡਿਲੀਵਰੀ।',
      b2bPrimaryCta: 'ਥੋਕ ਕੋਟੇਸ਼ਨ ਮੰਗੋ',
      b2bSecondaryCta: 'ਕੈਟਾਲਾਗ ਡਾਊਨਲੋਡ ਕਰੋ',
    },
    trustStrip: [
      'ਮੇਡ ਇਨ ਇੰਡੀਆ (ਜਲੰਧਰ)',
      'GST ਬਿੱਲ ਉਪਲਬਧ',
      'ਥੋਕ ਤੇ OEM ਸਪਲਾਈ',
      'ਪੈਨ-ਇੰਡੀਆ ਤੇ ਐਕਸਪੋਰਟ ਡਿਲੀਵਰੀ',
    ],
  },
};
