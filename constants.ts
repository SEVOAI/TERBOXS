
import { CategoryType } from './types';

export const CATEGORIES: { name: CategoryType; description: string; label: string }[] = [
  { name: 'Action', label: 'أكشن', description: 'أفلام عالية الكثافة مليئة بالانفجارات والقتال ومشاهد مليئة بالأدرينالين.' },
  { name: 'Anime', label: 'أنمي', description: 'أحدث حلقات وأفلام الأنمي اليابانية المترجمة والمدبلجة بجودة عالية.' },
  { name: 'Thriller', label: 'تشويق', description: 'قصص غامضة مليئة بالتوتر والمنعطفات غير المتوقعة.' },
  { name: 'Horror', label: 'رعب', description: 'أفلام مرعبة ومظلمة مصممة لإثارة الخوف والتشويق واللحظات المثيرة.' },
  { name: 'Comedy', label: 'كوميديا', description: 'أفلام خفيفة ومضحكة تهدف إلى الترفيه ورسم الابتسامة.' },
  { name: 'Romance', label: 'رومانسي', description: 'قصص حب عاطفية مليئة بالشغف والدراما واللحظات المؤثرة.' },
  { name: 'Sci-Fi', label: 'خيال علمي', description: 'أفلام مستقبلية تتميز بالتكنولوجيا المتقدمة والسفر عبر الفضاء.' },
  { name: 'Fantasy', label: 'فانتازيا', description: 'عوالم سحرية ومخلوقات أسطورية ومغامرات ملحمية خارج حدود الواقع.' },
  { name: 'Crime', label: 'جريمة', description: 'قصص تركز على المجرمين والتحقيقات والعوالم السفلية.' },
  { name: 'Drama', label: 'دراما', description: 'سرد قصصي قوي مع شخصيات عميقة وروايات عاطفية.' },
];
