export const SUPABASE_URL = "https://bntgvbmwqcmmygzsllji.supabase.co";
export const SUPABASE_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJudGd2Ym13cWNtbXlnenNsbGppIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA5NDg5MjksImV4cCI6MjA5NjUyNDkyOX0.xjVFcE8B3ft4aLX5O4HmBDa2fGetqtIwwuXA0z__8c4";

export const UNITS = [
  "SANY SKT80S",
  "SANY SKT90S",
  "SANY SKT105S",
  "SANY SRT95C",
  "SANY SYZ326",
  "SANY SYZ440C"
];

export const PM_INTERVALS = ["250 Jam", "500 Jam", "1000 Jam", "2000 Jam", "Insidentil", "Check berkala"];

export const COMPANY_INFO = {
  name: "PT Orenzasia Design",
  address: "Jakarta, Indonesia",
  phone: "+62 xxx xxxx xxxx",
  email: "parts@orenzasia.co.id",
  npwp: "XX.XXX.XXX.X-XXX.XXX",
  bank: "BCA – No. Rek: XXXX XXXX XX a.n. PT Orenzasia Design"
};

export const TIER_COLORS = {
  "Tier 1": "#16a34a",
  "Tier 2": "#ca8a04",
  "Tier 3": "#ea580c",
  "Tier 4": "#dc2626",
};

export function formatRp(val) {
  if (!val || isNaN(val)) return "–";
  return "Rp " + Number(val).toLocaleString("id-ID");
}

export function getTierColor(tier) {
  const t = Object.keys(TIER_COLORS).find(k => (tier||"").includes(k));
  return t ? TIER_COLORS[t] : "#6b7280";
}
