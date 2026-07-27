/**
 * Centralized Internationalization & Localization Dictionary for Max Fire Music v2.0
 * Supports English (en), French (fr), Spanish (es), Portuguese (pt), and Arabic (ar).
 */

export type SupportedLanguage = 'en' | 'fr' | 'es' | 'pt' | 'ar';

export interface TranslationDictionary {
  appName: string;
  tagline: string;
  home: string;
  search: string;
  aiAssistant: string;
  radio: string;
  myLibrary: string;
  fireMix: string;
  artistPortal: string;
  adminDashboard: string;
  nowPlaying: string;
  downloadOffline: string;
  offlineMode: string;
  settings: string;
  equalizer: string;
  voiceSearchPrompt: string;
  listeningStats: string;
  securityStatus: string;
  releaseCandidate: string;
  play: string;
  pause: string;
  next: string;
  previous: string;
  shuffle: string;
  repeat: string;
  likedSongs: string;
  playlists: string;
}

export const translations: Record<SupportedLanguage, TranslationDictionary> = {
  en: {
    appName: 'Max Fire Music',
    tagline: 'High Definition Music Streaming & AI Voice Assistant',
    home: 'Home',
    search: 'Search',
    aiAssistant: 'Max Fire AI',
    radio: 'Live Radio',
    myLibrary: 'My Library',
    fireMix: 'Fire Mix',
    artistPortal: 'Artist Portal',
    adminDashboard: 'Admin Dashboard',
    nowPlaying: 'Now Playing',
    downloadOffline: 'Download for Offline',
    offlineMode: 'Offline Mode Active',
    settings: 'Settings',
    equalizer: '10-Band Equalizer',
    voiceSearchPrompt: 'Listening... Say a song name, genre, or mood',
    listeningStats: 'Your Listening Insights',
    securityStatus: 'SRE & Security Status',
    releaseCandidate: 'Release Candidate v2.0 (RC1)',
    play: 'Play',
    pause: 'Pause',
    next: 'Next',
    previous: 'Previous',
    shuffle: 'Shuffle',
    repeat: 'Repeat',
    likedSongs: 'Liked Songs',
    playlists: 'Playlists'
  },
  fr: {
    appName: 'Max Fire Music',
    tagline: 'Streaming musique HD et Assistant Vocal IA',
    home: 'Accueil',
    search: 'Rechercher',
    aiAssistant: 'IA Max Fire',
    radio: 'Radio en direct',
    myLibrary: 'Ma Bibliothèque',
    fireMix: 'Mix Explosif',
    artistPortal: 'Espace Artiste',
    adminDashboard: 'Tableau Admin',
    nowPlaying: 'En cours de lecture',
    downloadOffline: 'Télécharger hors-ligne',
    offlineMode: 'Mode Hors-ligne Actif',
    settings: 'Paramètres',
    equalizer: 'Égaliseur 10 Bandes',
    voiceSearchPrompt: 'Écoute en cours... Dites une chanson ou un genre',
    listeningStats: 'Vos Statistiques d\'Écoute',
    securityStatus: 'Sécurité et Infrastructure SRE',
    releaseCandidate: 'Version Finale RC1 v2.0',
    play: 'Jouer',
    pause: 'Pause',
    next: 'Suivant',
    previous: 'Précédent',
    shuffle: 'Aléatoire',
    repeat: 'Répéter',
    likedSongs: 'Chansons Aimées',
    playlists: 'Listes de Lecture'
  },
  es: {
    appName: 'Max Fire Music',
    tagline: 'Música en Alta Definición y Asistente de Voz IA',
    home: 'Inicio',
    search: 'Buscar',
    aiAssistant: 'Max Fire IA',
    radio: 'Radio en Vivo',
    myLibrary: 'Mi Biblioteca',
    fireMix: 'Fire Mix',
    artistPortal: 'Portal de Artistas',
    adminDashboard: 'Panel de Administración',
    nowPlaying: 'Sonando Ahora',
    downloadOffline: 'Descargar Offline',
    offlineMode: 'Modo Offline Activo',
    settings: 'Ajustes',
    equalizer: 'Ecualizador de 10 Bandas',
    voiceSearchPrompt: 'Escuchando... Di un artista, canción o género',
    listeningStats: 'Tus Estadísticas de Escucha',
    securityStatus: 'Estado de Seguridad SRE',
    releaseCandidate: 'Candidato de Lanzamiento v2.0 (RC1)',
    play: 'Reproducir',
    pause: 'Pausa',
    next: 'Siguiente',
    previous: 'Anterior',
    shuffle: 'Aleatorio',
    repeat: 'Repetir',
    likedSongs: 'Canciones Favoritas',
    playlists: 'Listas de Reproducción'
  },
  pt: {
    appName: 'Max Fire Music',
    tagline: 'Transmissão de Música HD e Assistente de Voz IA',
    home: 'Início',
    search: 'Pesquisar',
    aiAssistant: 'IA Max Fire',
    radio: 'Rádio Ao Vivo',
    myLibrary: 'Minha Biblioteca',
    fireMix: 'Mix de Fogo',
    artistPortal: 'Portal do Artista',
    adminDashboard: 'Painel do Administrador',
    nowPlaying: 'Tocando Agora',
    downloadOffline: 'Baixar Offline',
    offlineMode: 'Modo Offline Ativo',
    settings: 'Configurações',
    equalizer: 'Equalizador de 10 Bandas',
    voiceSearchPrompt: 'Ouvindo... Diga o nome de uma música ou gênero',
    listeningStats: 'Estatísticas de Audição',
    securityStatus: 'Segurança SRE e Infraestrutura',
    releaseCandidate: 'Versão Final RC1 v2.0',
    play: 'Tocar',
    pause: 'Pausar',
    next: 'Próxima',
    previous: 'Anterior',
    shuffle: 'Aleatório',
    repeat: 'Repetir',
    likedSongs: 'Músicas Curtidas',
    playlists: 'Listas de Reprodução'
  },
  ar: {
    appName: 'ماكس فاير ميوزيك',
    tagline: 'بث موسيقي عالي الدقة ومساعد ذكاء اصطناعي صوتي',
    home: 'الرئيسية',
    search: 'بحث',
    aiAssistant: 'الذكاء الاصطناعي',
    radio: 'الراديو المباشر',
    myLibrary: 'مكتبتي',
    fireMix: 'فاير ميكس',
    artistPortal: 'بوابة الفنانين',
    adminDashboard: 'لوحة التحكم',
    nowPlaying: 'يعزف الآن',
    downloadOffline: 'تنزيل للاستماع بدون إنترنت',
    offlineMode: 'وضع عدم الاتصال مفعل',
    settings: 'الإعدادات',
    equalizer: 'معادل الصوت 10 حزم',
    voiceSearchPrompt: 'جاري الاستماع... اذكر اسم أغنية أو نوع موسيقي',
    listeningStats: 'تحليلات الاستماع الخاصة بك',
    securityStatus: 'حالة الأمان والبنية التحتية',
    releaseCandidate: 'الإصدار النهائي RC1 v2.0',
    play: 'تشغيل',
    pause: 'إيقاف مؤقت',
    next: 'التالي',
    previous: 'السابق',
    shuffle: 'خلط',
    repeat: 'تكرار',
    likedSongs: 'الأغاني المفضلة',
    playlists: 'قوائم التشغيل'
  }
};

export const getTranslation = (lang: SupportedLanguage, key: keyof TranslationDictionary): string => {
  return translations[lang]?.[key] || translations.en[key] || key;
};
