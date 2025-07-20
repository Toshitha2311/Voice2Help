export interface Scheme {
  id: string;
  name: string; // English
  nameHindi: string;
  nameTelugu: string;
  nameTamil: string;
  nameKannada: string;
  nameMalayalam: string;
  nameGujarati: string;
  nameBengali: string;
  nameMarathi: string;
  category: string;
  description: string; // English
  descriptionHindi: string;
  descriptionTelugu: string;
  descriptionTamil: string;
  descriptionKannada: string;
  descriptionMalayalam: string;
  descriptionGujarati: string;
  descriptionBengali: string;
  descriptionMarathi: string;
  keywords: string[];
  eligibility: string; // English
  eligibilityHindi: string;
  eligibilityTelugu: string;
  eligibilityTamil: string;
  eligibilityKannada: string;
  eligibilityMalayalam: string;
  eligibilityGujarati: string;
  eligibilityBengali: string;
  eligibilityMarathi: string;
  benefits: string; // English
  benefitsHindi: string;
  benefitsTelugu: string;
  benefitsTamil: string;
  benefitsKannada: string;
  benefitsMalayalam: string;
  benefitsGujarati: string;
  benefitsBengali: string;
  benefitsMarathi: string;
  applicationLink: string;
  contactNumber: string;
  // Optional fields for additional information
  documentsRequired?: string;
  documentsRequiredHindi?: string;
  documentsRequiredTelugu?: string;
  documentsRequiredTamil?: string;
  documentsRequiredKannada?: string;
  documentsRequiredMalayalam?: string;
  documentsRequiredGujarati?: string;
  documentsRequiredBengali?: string;
  documentsRequiredMarathi?: string;
  lastUpdated?: Date;
}