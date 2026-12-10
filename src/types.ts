export type Lang = 'en' | 'ar';

export type AppSection =
  | 'home'
  | 'feeding-guide'
  | 'assessment'
  | 'education'
  | 'myths-facts'
  | 'chatbot'
  | 'dashboard'
  | 'auth';

export interface UserAccount {
  id: string;
  email: string;
  name: string;
  createdAt?: string;
}

export interface MedicalInfo {
  allergies: string[];
  customAllergies: string;
  chronicConditions: string[];
  customConditions: string;
  medications: string;
  previousDeficiencies: string[];
  previousGrowthIssues: string;
  feedingDifficulties: string[];
  dietaryRequirements: string[];
}

export interface EatingHabits {
  milkType: 'exclusive_breastfeeding' | 'formula' | 'mixed' | 'whole_milk' | 'fortified_plant' | 'none';
  feedingPattern: 'responsive' | 'scheduled' | 'grazing' | 'forced_or_distracted';
  mealsPerDay: number;
  regularFoods: string;
  favoriteFoods: string;
  dislikedFoods: string;
  waterIntakeMl: number;
  appetiteLevel: 'strong' | 'moderate' | 'variable' | 'low';
  mealRoutine: string;
  parentConcerns: string;
}

export interface ChildProfile {
  id?: string;
  name: string;
  dob: string; // YYYY-MM-DD
  sex: 'male' | 'female';
  weightKg: number | null;
  heightCm: number | null;
  headCircumferenceCm: number | null;
  isPremature: boolean;
  gestationalAgeWeeks: number | null;
  medical: MedicalInfo;
  habits: EatingHabits;
  createdAt?: string;
  updatedAt?: string;
}

export interface GrowthLog {
  id: string;
  child_id: string;
  recorded_at: string;
  weight_kg: number | null;
  height_cm: number | null;
  head_circumference_cm: number | null;
  notes: string;
}

export interface GrowthIndicatorResult {
  indicator: 'weightForAge' | 'heightForAge' | 'weightForHeight' | 'bmiForAge' | 'headCircumferenceForAge';
  labelEn: string;
  labelAr: string;
  valueLabel: string;
  zScore: number;
  band: 'severely_low' | 'low' | 'typical' | 'elevated' | 'high';
  interpretationEn: string;
  interpretationAr: string;
  whoMedian: number;
}

export interface PersonalizedReport {
  generatedAt: string;
  childName: string;
  ageSummary: {
    years: number;
    months: number;
    days: number;
    totalMonths: number;
    correctedMonths: number | null;
    isUsingCorrectedAge: boolean;
  };
  profileSummary: string;
  growthIndicators: GrowthIndicatorResult[];
  nutritionalPriorities: string[];
  recommendedFoods: { category: string; items: string[] }[];
  foodsToAvoid: { reason: string; items: string[] }[];
  foodsToLimit: string[];
  dailyMealPlan: { slot: string; suggestion: string }[];
  dislikedAlternatives: { disliked: string; alternatives: string[] }[];
  nutritionalConcerns: string[];
  hydrationGuidance: string;
  practicalRecommendations: string[];
  whenToSeekAssessment: string[];
  requiresUrgentReview: boolean;
}

export interface AssessmentRecord {
  id: string;
  childId: string;
  ageMonths: number;
  summary: {
    weightKg: number | null;
    heightCm: number | null;
    allergies: string[];
  };
  report: PersonalizedReport;
  createdAt: string;
}

export interface MalnutritionCategory {
  id: 'stunting' | 'wasting' | 'overweight';
  percentage: number;
  affectedMillions: number;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  explanationEn: string;
  explanationAr: string;
  color: string;
}

export interface MalnutritionDataset {
  id: string;
  edition: string;
  reportingYear: number;
  publicationDate: string;
  sourceName: string;
  sourceUrl: string;
  scopeEn: string;
  scopeAr: string;
  categories: MalnutritionCategory[];
}

export interface BilingualText {
  en: string;
  ar: string;
}

export interface BilingualList {
  en: string[];
  ar: string[];
}

export interface AgeStageGuide {
  id: '0-6m' | '6-8m' | '9-11m' | '12-23m' | '2-3y' | '4-6y';
  label: BilingualText;
  ageSub: BilingualText;
  accentColor: string;
  priorities: BilingualList;
  recommendedFoods: BilingualList;
  foodsToAvoid: BilingualList;
  foodsToLimit: BilingualList;
  textures: BilingualText;
  mealFrequency: BilingualText;
  importantNutrients: BilingualList;
  ironSources: BilingualList;
  calciumVitaminD: BilingualList;
  proteinSources: BilingualList;
  fruitsVegetables: BilingualList;
  breastfeedingGuidance: BilingualText;
  hydration: BilingualText;
  foodSafety: BilingualList;
  chokingPrevention: BilingualList;
  sampleDailyMeals: { slot: BilingualText; meal: BilingualText }[];
  warnings: BilingualList;
}

export interface NursingRoleItem {
  id: string;
  title: BilingualText;
  summary: BilingualText;
  responsibilities: BilingualList;
  color: string;
}

export interface EducationTopic {
  id: string;
  category: 'breastfeeding' | 'complementary' | 'nutrients' | 'habits' | 'safety';
  ageRange: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  explanation: BilingualText;
  practicalTips: BilingualList;
  evidenceNote: BilingualText;
  accentBg: string;
}

export interface MythFactItem {
  id: string;
  statement: BilingualText;
  answer: 'myth' | 'fact';
  explanation: BilingualText;
  takeaway: BilingualText;
}

export interface HealthyRecipe {
  id: string;
  ageStage: string;
  ageLabel: BilingualText;
  title: BilingualText;
  prepMinutes: number;
  allergens: string[];
  ingredients: BilingualList;
  steps: BilingualList;
  nutritionHighlight: BilingualText;
}
