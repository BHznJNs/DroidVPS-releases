import "./global.css";
import { changeLanguage, preferredLanguage } from "./l10n/locale";
import "./components/site-header";
import "./components/hero-section";
import "./components/use-cases";
import "./components/faq-section";
import "./components/site-footer";
changeLanguage(preferredLanguage());
