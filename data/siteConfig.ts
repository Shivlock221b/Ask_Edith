export const site = {
  name: "EDITH",
  title: "EDITH | AI for industrial safety and maintenance",
  description: "Spot hazards, check work against approved procedures and guide maintenance with the EDITH wearable, Android app and supervisor dashboard.",
  email: "info@kaydaar.in",
  workspace: "https://edithsafe.vercel.app/procedures",
  appPrivacy: "https://edithsafe.vercel.app/edith/privacy.html",
  deleteAccount: "https://edithsafe.vercel.app/edith/delete-account.html",
};

export const solutions = [
  { id: "maintenance", label: "Maintenance co-pilot" },
  { id: "safety", label: "Safety observations" },
  { id: "walkaround", label: "SOP walkarounds" },
] as const;

export const products = [
  { id: "wearable", label: "Wearable" },
  { id: "android", label: "Android app" },
  { id: "dashboard", label: "Web dashboard" },
] as const;
