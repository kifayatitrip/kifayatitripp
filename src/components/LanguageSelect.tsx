import { Languages } from "lucide-react";
import { useLanguage, type Language } from "@/lib/language";

export function LanguageSelect() {
  const { language, setLanguage } = useLanguage();
  return <div className="language-control"><Languages className="h-4 w-4 shrink-0" aria-hidden="true" /><select aria-label="Page language" value={language} onChange={(event) => setLanguage(event.target.value as Language)} className="language-select"><option value="hinglish">Hinglish</option><option value="en">English</option><option value="hi">हिन्दी</option></select></div>;
}
