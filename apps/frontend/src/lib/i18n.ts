export type Language = 'en' | 'fa';

interface I18nConfig {
  language: Language;
  isRTL: boolean;
}

class I18nService {
  private config: I18nConfig = {
    language: 'en',
    isRTL: false,
  };

  private listeners: Array<(config: I18nConfig) => void> = [];

  constructor() {
    this.detectLanguage();
  }

  private detectLanguage(): void {
    // Detect language from browser or localStorage
    const savedLang = localStorage.getItem('language') as Language;
    const browserLang = navigator.language.startsWith('fa') ? 'fa' : 'en';
    const language = savedLang || browserLang;
    
    this.setLanguage(language);
  }

  setLanguage(language: Language): void {
    this.config = {
      language,
      isRTL: language === 'fa',
    };
    
    localStorage.setItem('language', language);
    document.documentElement.dir = this.config.isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    this.notifyListeners();
  }

  getLanguage(): Language {
    return this.config.language;
  }

  isRTL(): boolean {
    return this.config.isRTL;
  }

  getConfig(): I18nConfig {
    return { ...this.config };
  }

  subscribe(listener: (config: I18nConfig) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener(this.config));
  }
}

export const i18n = new I18nService();
