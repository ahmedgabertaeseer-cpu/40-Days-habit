import { Habit, Language } from './types';

export const CYCLE_LENGTH = 40;

export const DEFAULT_HABITS: Habit[] = [
  { id: 'prayer', name: { en: 'Prayer', ar: 'الصلاة' }, icon: 'Hands' },
  { id: 'reading', name: { en: 'Reading', ar: 'القراءة' }, icon: 'BookOpen' },
  { id: 'exercise', name: { en: 'Exercise', ar: 'الرياضة' }, icon: 'Dumbbell' },
  { id: 'writing', name: { en: 'Writing', ar: 'الكتابة' }, icon: 'PenTool' },
  { id: 'learning', name: { en: 'Learning', ar: 'التعلم' }, icon: 'Brain' },
  { id: 'eating', name: { en: 'Healthy Eating', ar: 'أكل صحي' }, icon: 'Apple' },
  { id: 'sleep', name: { en: 'Sleep Routine', ar: 'النوم' }, icon: 'Moon' },
  { id: 'water', name: { en: 'Water Intake', ar: 'شرب الماء' }, icon: 'Droplets' },
];

export const AVAILABLE_ICONS = [
  'Activity', 'Apple', 'BookOpen', 'Brain', 'Coffee', 'Droplets', 'Dumbbell', 
  'Feather', 'Flame', 'Footprints', 'GlassWater', 'Globe', 'GraduationCap', 
  'Hands', 'Heart', 'Home', 'Laptop', 'Leaf', 'Moon', 'Music', 
  'PenTool', 'Smile', 'Star', 'Sun', 'Sunrise', 'Target', 'Watch', 'Zap'
];

export const QUOTES = [
  { en: "A journey of a thousand miles begins with a single step.", ar: "رحلة الألف ميل تبدأ بخطوة." },
  { en: "Consistency is key.", ar: "الاستمرارية هي المفتاح." },
  { en: "Small habits make big differences.", ar: "عادات صغيرة تصنع فروقات كبيرة." },
  { en: "Today is a new opportunity.", ar: "اليوم هو فرصة جديدة." },
  { en: "Focus on progress, not perfection.", ar: "ركز على التقدم، لا الكمال." },
  { en: "Discipline is freedom.", ar: "الانضباط هو الحرية." },
  { en: "Believe you can and you're halfway there.", ar: "آمن بأنك تستطيع وستكون قطعت نصف الطريق." },
  { en: "Every day is a fresh start.", ar: "كل يوم هو بداية جديدة." },
  { en: "Make it count.", ar: "اجعل هذا اليوم محسوباً." },
  { en: "Keep going.", ar: "استمر." },
];

export const UI_TEXT = {
  greeting: { en: "Hello", ar: "مرحباً" },
  day: { en: "Day", ar: "اليوم" },
  of: { en: "of", ar: "من" },
  whatName: { en: "What should we call you?", ar: "بماذا نناديك؟" },
  continue: { en: "Continue", ar: "استمرار" },
  selectHabits: { en: "Choose your habits", ar: "اختر عاداتك" },
  notToday: { en: "Not today", ar: "ليس اليوم" },
  commit: { en: "Hold to commit", ar: "اضغط مطولاً" },
  completed: { en: "habits completed", ar: "عادات منجزة" },
  addReflection: { en: "Add reflection", ar: "أضف تأملاً" },
  save: { en: "Save", ar: "حفظ" },
  cancel: { en: "Cancel", ar: "إلغاء" },
  add: { en: "Add", ar: "إضافة" },
  addHabit: { en: "Add New Habit", ar: "إضافة عادة جديدة" },
  habitName: { en: "Habit Name", ar: "اسم العادة" },
  selectIcon: { en: "Select Icon", ar: "اختر أيقونة" },
  reflectionPrompt: { en: "How was your day?", ar: "كيف كان يومك؟" },
  journey: { en: "Journey", ar: "الرحلة" },
  profile: { en: "Profile", ar: "الملف الشخصي" },
  today: { en: "Today", ar: "اليوم" },
  home: { en: "Home", ar: "الرئيسية" },
  reset: { en: "Reset Journey", ar: "إعادة الرحلة" },
  resetConfirm: { en: "Are you sure you want to start over? All progress will be lost.", ar: "هل أنت متأكد من البدء من جديد؟ سيتم حذف جميع البيانات." },
  theme: { en: "Toggle Theme", ar: "تغيير المظهر" },
  language: { en: "Language", ar: "اللغة" },
  missed: { en: "Missed", ar: "فائت" },
  stats: { en: "Statistics", ar: "الإحصائيات" },
  completedDays: { en: "Completed Days", ar: "أيام مكتملة" },
  missedDays: { en: "Missed Days", ar: "أيام فائتة" },
  habitsList: { en: "Your Habits", ar: "عاداتك" },
  reflections: { en: "Reflections", ar: "التأملات" },
  history: { en: "History", ar: "السجل" },
  manageHabits: { en: "Manage Habits", ar: "إدارة العادات" },
  viewJourney: { en: "View Timeline", ar: "عرض الجدول" },
  viewReflections: { en: "View History", ar: "عرض السجل" },
  completeToday: { en: "Complete Today", ar: "أكمل اليوم" },
  noReflections: { en: "No reflections yet", ar: "لا توجد تأملات بعد" },
  progress: { en: "Today's Progress", ar: "إنجاز اليوم" },
  noHabitsCompleted: { en: "No habits completed yet", ar: "لم تنجز أي عادة بعد" },
  journeyLegend: { en: "Journey Legend", ar: "مفتاح الرحلة" },
  flow: { en: "Flow", ar: "انسياب" },
  resistance: { en: "Resistance", ar: "مقاومة" },
  return: { en: "Return", ar: "عودة" },
  returnDays: { en: "Return Days", ar: "أيام العودة" },
};