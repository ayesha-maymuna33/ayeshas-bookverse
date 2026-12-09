import { PoemLanguage } from '../data/poems';

export function getLangTag(lang: PoemLanguage): string {
  switch (lang) {
    case 'Bangla':
      return 'bn';
    case 'Hinglish':
      return 'hi-Latn';
    case 'English':
      return 'en';
  }
}

export function getCardShayariClass(lang: PoemLanguage): string {
  switch (lang) {
    case 'Bangla':
      return 'script-bangla text-left text-[1.18rem] sm:text-[1.24rem]';
    case 'Hinglish':
      return 'script-hinglish text-left text-[1.14rem] sm:text-[1.2rem]';
    case 'English':
      return 'script-english text-left text-[1.14rem] sm:text-[1.2rem]';
  }
}

export function getModalShayariClass(lang: PoemLanguage): string {
  switch (lang) {
    case 'Bangla':
      return 'script-bangla text-left text-xl sm:text-2xl';
    case 'Hinglish':
      return 'script-hinglish text-left text-xl sm:text-2xl';
    case 'English':
      return 'script-english text-left text-xl sm:text-2xl';
  }
}
