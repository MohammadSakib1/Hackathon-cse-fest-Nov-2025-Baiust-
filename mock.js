// Mock data for ShasthoSheba Community Health Navigator

export const healthFacilities = [
  {
    id: 1,
    name: "Dhaka Community Clinic",
    type: "Community Clinic",
    upazila: "Dhanmondi",
    union: "Kalabagan",
    landmark: "Near the big mango tree",
    services: ["Mental Health First Aid", "General Checkup", "Maternal Care"],
    phone: "+880-1234-567890",
    distance: "0.5 km",
    available: true
  },
  {
    id: 2,
    name: "Mirpur Upazila Health Complex",
    type: "Upazila Health Complex",
    upazila: "Mirpur",
    union: "Mirpur-10",
    landmark: "Next to the school",
    services: ["Emergency Care", "Vaccination", "Maternal Care", "Child Health"],
    phone: "+880-1234-567891",
    distance: "2.3 km",
    available: true
  },
  {
    id: 3,
    name: "NGO Drop-in Center - Hope Foundation",
    type: "NGO Center",
    upazila: "Uttara",
    union: "Uttara-7",
    landmark: "Behind the market",
    services: ["Mental Health Support", "Counseling", "Peer Support"],
    phone: "+880-1234-567892",
    distance: "3.1 km",
    available: true
  },
  {
    id: 4,
    name: "Local Pharmacy - MediCare",
    type: "Pharmacy",
    upazila: "Dhanmondi",
    union: "Shankar",
    landmark: "Main road junction",
    services: ["Medicines", "First Aid"],
    phone: "+880-1234-567893",
    distance: "0.8 km",
    available: true
  },
  {
    id: 5,
    name: "Community Health Worker - Fatima",
    type: "CHW Contact Point",
    upazila: "Dhanmondi",
    union: "Kalabagan",
    landmark: "Village center",
    services: ["Mental Health First Aid", "Home Visits", "Health Education"],
    phone: "+880-1234-567894",
    distance: "1.2 km",
    available: true
  }
];

export const seasonalHealthTips = [
  {
    id: 1,
    season: "Monsoon",
    months: "June-September",
    icon: "cloud-rain",
    tips: [
      {
        title: "Dengue Prevention",
        description: "Empty all containers with standing water. Cover water storage containers. Use mosquito nets while sleeping.",
        priority: "high"
      },
      {
        title: "Clean Drinking Water",
        description: "Boil water for 10 minutes before drinking. Store boiled water in clean, covered containers.",
        priority: "high"
      },
      {
        title: "Flood Safety",
        description: "Avoid walking through flood water. Keep first aid kit ready. Know the location of nearest shelter.",
        priority: "medium"
      }
    ]
  },
  {
    id: 2,
    season: "Winter",
    months: "December-February",
    icon: "snowflake",
    tips: [
      {
        title: "Cold & Flu Care",
        description: "Keep children warm with adequate clothing. Drink warm fluids. Wash hands frequently with soap.",
        priority: "high"
      },
      {
        title: "Pneumonia Warning Signs",
        description: "Watch for fast breathing, chest pain, or high fever in children. Seek immediate medical help if these occur.",
        priority: "high"
      },
      {
        title: "Elderly Care",
        description: "Keep elderly warm. Monitor for breathing difficulties. Ensure adequate nutrition.",
        priority: "medium"
      }
    ]
  },
  {
    id: 3,
    season: "Summer",
    months: "March-May",
    icon: "sun",
    tips: [
      {
        title: "Heat Stroke Prevention",
        description: "Stay hydrated. Avoid direct sun during 11am-3pm. Wear light-colored, loose clothing.",
        priority: "high"
      },
      {
        title: "Oral Rehydration Therapy",
        description: "For diarrhea, mix 1 liter water + 6 teaspoons sugar + half teaspoon salt. Give small sips frequently.",
        priority: "high"
      },
      {
        title: "Food Safety",
        description: "Cook food thoroughly. Wash fruits and vegetables. Avoid eating food left at room temperature.",
        priority: "medium"
      }
    ]
  },
  {
    id: 4,
    season: "Year-Round",
    months: "All Year",
    icon: "heart",
    tips: [
      {
        title: "Handwashing",
        description: "Wash hands with soap before eating, after toilet, and after touching animals. Rub for 20 seconds.",
        priority: "high"
      },
      {
        title: "When to See a Doctor",
        description: "Persistent fever over 3 days, severe headache, difficulty breathing, chest pain, or unusual bleeding.",
        priority: "high"
      },
      {
        title: "Mental Health",
        description: "Talk to someone if you feel persistently sad, anxious, or lose interest in daily activities.",
        priority: "medium"
      }
    ]
  }
];

export const vaccinationSchedule = [
  { age: "At Birth", vaccines: ["BCG", "OPV-0", "Hepatitis B-1"] },
  { age: "6 Weeks", vaccines: ["OPV-1", "Pentavalent-1", "PCV-1", "Rota-1"] },
  { age: "10 Weeks", vaccines: ["OPV-2", "Pentavalent-2", "PCV-2", "Rota-2"] },
  { age: "14 Weeks", vaccines: ["OPV-3", "Pentavalent-3", "PCV-3", "IPV"] },
  { age: "9 Months", vaccines: ["Measles-Rubella-1", "OPV-4"] },
  { age: "15 Months", vaccines: ["Measles-Rubella-2"] }
];

export const ancSchedule = [
  {
    visit: "1st Visit",
    timing: "Before 16 weeks",
    tests: ["Blood pressure", "Weight", "Urine test", "Blood group", "Hemoglobin"],
    advice: "Start iron and folic acid tablets. Discuss birth plan."
  },
  {
    visit: "2nd Visit",
    timing: "24-28 weeks",
    tests: ["Blood pressure", "Weight", "Fundal height", "Fetal heart rate"],
    advice: "Continue supplements. Monitor baby movements."
  },
  {
    visit: "3rd Visit",
    timing: "32 weeks",
    tests: ["Blood pressure", "Weight", "Fundal height", "Position of baby"],
    advice: "Discuss delivery preferences. Watch for danger signs."
  },
  {
    visit: "4th Visit",
    timing: "36 weeks",
    tests: ["Blood pressure", "Weight", "Pelvic examination", "Baby position"],
    advice: "Prepare hospital bag. Know emergency contact numbers."
  },
  {
    visit: "Weekly Visits",
    timing: "After 36 weeks",
    tests: ["Blood pressure", "Weight", "Baby movements"],
    advice: "Monitor closely for labor signs. Rest adequately."
  }
];

export const moodOptions = [
  { value: 1, label: "Very Stressed", emoji: "😰", color: "#ef4444" },
  { value: 2, label: "Stressed", emoji: "😟", color: "#f97316" },
  { value: 3, label: "Neutral", emoji: "😐", color: "#eab308" },
  { value: 4, label: "Good", emoji: "🙂", color: "#84cc16" },
  { value: 5, label: "Very Good", emoji: "😊", color: "#22c55e" }
];

export const dangerSigns = [
  {
    category: "Emergency",
    symptoms: ["Severe chest pain", "Difficulty breathing", "Unconsciousness", "Heavy bleeding", "Severe head injury"],
    action: "Go to the hospital immediately or call emergency services.",
    color: "red"
  },
  {
    category: "See Doctor Soon",
    symptoms: ["Persistent fever over 3 days", "Severe diarrhea or vomiting", "Severe abdominal pain", "Jaundice (yellow eyes/skin)"],
    action: "Visit a doctor within 24 hours at your nearest health facility.",
    color: "orange"
  },
  {
    category: "Mental Health",
    symptoms: ["Persistent sadness for 2+ weeks", "Loss of interest in activities", "Severe anxiety", "Thoughts of self-harm"],
    action: "Talk to a trained mental health supporter or use our anonymous help request.",
    color: "blue"
  }
];

export const getMockCheckInHistory = () => {
  const history = [];
  const today = new Date();
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    history.push({
      date: date.toISOString().split('T')[0],
      mood: Math.floor(Math.random() * 5) + 1,
      notes: i % 2 === 0 ? "Feeling better today" : ""
    });
  }
  
  return history.reverse();
};
