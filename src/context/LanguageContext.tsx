import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "hi";

interface Translations {
  [key: string]: {
    en: string;
    hi: string;
  };
}

export const translations: Translations = {
  // Common
  dashboard: { en: "Dashboard", hi: "डैशबोर्ड" },
  scadaMonitoring: { en: "SCADA Monitoring", hi: "स्काडा निगरानी" },
  scadaManagement: { en: "SCADA Management", hi: "स्काडा प्रबंधन" },
  userManagement: { en: "User Management", hi: "उपयोगकर्ता प्रबंधन" },
  reports: { en: "Reports", hi: "रिपोर्ट" },
  settings: { en: "Settings", hi: "सेटिंग्स" },
  grievances: { en: "Grievances", hi: "शिकायतें" },
  devices: { en: "Devices", hi: "उपकरण" },
  logout: { en: "Logout", hi: "लॉग आउट" },
  login: { en: "Login", hi: "लॉग इन" },
  
  // Login Page
  welcomeBack: { en: "Welcome Back", hi: "वापसी पर स्वागत है" },
  loginToAccount: { en: "Login to your account", hi: "अपने खाते में लॉग इन करें" },
  username: { en: "Username", hi: "उपयोगकर्ता नाम" },
  password: { en: "Password", hi: "पासवर्ड" },
  enterUsername: { en: "Enter your username", hi: "अपना उपयोगकर्ता नाम दर्ज करें" },
  enterPassword: { en: "Enter your password", hi: "अपना पासवर्ड दर्ज करें" },
  signIn: { en: "Sign In", hi: "साइन इन करें" },
  invalidCredentials: { en: "Invalid username or password", hi: "अमान्य उपयोगकर्ता नाम या पासवर्ड" },
  
  // Dashboard
  totalSolarPumps: { en: "Total Solar Pumps", hi: "कुल सोलर पंप" },
  energyGeneratedToday: { en: "Energy Generated Today", hi: "आज की ऊर्जा उत्पादन" },
  activeBeneficiaries: { en: "Active Beneficiaries", hi: "सक्रिय लाभार्थी" },
  openGrievances: { en: "Open Grievances", hi: "खुली शिकायतें" },
  lastUpdated: { en: "Last updated", hi: "अंतिम अपडेट" },
  
  // Device Types
  solarPump: { en: "Solar Pump", hi: "सोलर पंप" },
  miniGrid: { en: "Mini Grid", hi: "मिनी ग्रिड" },
  rooftopSolar: { en: "Rooftop Solar", hi: "रूफटॉप सोलर" },
  highMast: { en: "High Mast", hi: "हाई मास्ट" },
  
  // Grievance
  createTicket: { en: "Create Ticket", hi: "टिकट बनाएं" },
  ticketStatus: { en: "Ticket Status", hi: "टिकट स्थिति" },
  pending: { en: "Pending", hi: "लंबित" },
  inProgress: { en: "In Progress", hi: "प्रगति में" },
  resolved: { en: "Resolved", hi: "समाधान हो गया" },
  closed: { en: "Closed", hi: "बंद" },
  
  // Ticket Form
  yourName: { en: "Your Name", hi: "आपका नाम" },
  mobileNumber: { en: "Mobile Number", hi: "मोबाइल नंबर" },
  email: { en: "Email", hi: "ईमेल" },
  selectDistrict: { en: "Select District", hi: "जिला चुनें" },
  selectSite: { en: "Select Site", hi: "साइट चुनें" },
  dueDate: { en: "Due Date", hi: "देय तिथि" },
  issueDescription: { en: "Solar Power Plant Name and Issue Description", hi: "सोलर पावर प्लांट का नाम और समस्या विवरण" },
  priorityLevel: { en: "Priority Level", hi: "प्राथमिकता स्तर" },
  fromDate: { en: "From Date", hi: "तारीख से" },
  contractor: { en: "Contractor", hi: "ठेकेदार" },
  uploadImages: { en: "Upload Images", hi: "छवियां अपलोड करें" },
  submit: { en: "Submit", hi: "जमा करें" },
  cancel: { en: "Cancel", hi: "रद्द करें" },
  
  // Priority
  low: { en: "Low", hi: "कम" },
  medium: { en: "Medium", hi: "मध्यम" },
  high: { en: "High", hi: "उच्च" },
  critical: { en: "Critical", hi: "गंभीर" },
  
  // Settings
  languageSettings: { en: "Language Settings", hi: "भाषा सेटिंग्स" },
  selectLanguage: { en: "Select Language", hi: "भाषा चुनें" },
  english: { en: "English", hi: "अंग्रेजी" },
  hindi: { en: "Hindi", hi: "हिंदी" },
  saveChanges: { en: "Save Changes", hi: "परिवर्तन सहेजें" },
  
  // Admin
  allTickets: { en: "All Tickets", hi: "सभी टिकट" },
  manageTickets: { en: "Manage Tickets", hi: "टिकट प्रबंधित करें" },
  searchTickets: { en: "Search tickets...", hi: "टिकट खोजें..." },
  filterByStatus: { en: "Filter by Status", hi: "स्थिति के अनुसार फ़िल्टर करें" },
  updateStatus: { en: "Update Status", hi: "स्थिति अपडेट करें" },
  resolve: { en: "Resolve", hi: "समाधान करें" },
  close: { en: "Close", hi: "बंद करें" },
  
  // Chatbot
  chatbotTitle: { en: "JREDA Support", hi: "जेरेडा सहायता" },
  chatbotWelcome: { en: "Hello! How can I help you today?", hi: "नमस्ते! आज मैं आपकी कैसे मदद कर सकता हूं?" },
  typeMessage: { en: "Type your message...", hi: "अपना संदेश लिखें..." },
  
  // User Dashboard
  myDevices: { en: "My Devices", hi: "मेरे उपकरण" },
  myTickets: { en: "My Tickets", hi: "मेरी टिकट" },
  deviceDashboard: { en: "Device Dashboard", hi: "उपकरण डैशबोर्ड" },
  
  // Misc
  poweredBy: { en: "Powered by", hi: "द्वारा संचालित" },
  govtOfJharkhand: { en: "Govt. of Jharkhand", hi: "झारखंड सरकार" },
  solarEnergyPlatform: { en: "Solar Energy Platform", hi: "सोलर ऊर्जा प्लेटफॉर्म" },
  all: { en: "All", hi: "सभी" },
  active: { en: "Active", hi: "सक्रिय" },
  inactive: { en: "Inactive", hi: "निष्क्रिय" },
  online: { en: "Online", hi: "ऑनलाइन" },
  offline: { en: "Offline", hi: "ऑफलाइन" },
  viewDetails: { en: "View Details", hi: "विवरण देखें" },
  actions: { en: "Actions", hi: "कार्रवाई" },
  noTicketsFound: { en: "No tickets found", hi: "कोई टिकट नहीं मिला" },
  ticketCreatedSuccess: { en: "Ticket created successfully!", hi: "टिकट सफलतापूर्वक बनाया गया!" },
  emailSent: { en: "Email notification sent to district officer", hi: "जिला अधिकारी को ईमेल सूचना भेजी गई" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem("jreda-language");
    return (saved as Language) || "en";
  });

  useEffect(() => {
    localStorage.setItem("jreda-language", language);
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
