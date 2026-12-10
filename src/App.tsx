import { NavbarHero } from './components/NavbarHero';
import { ClaudeChatDemo } from './components/ClaudeChatDemo';
import { PromptToVideoShowcase } from './components/PromptToVideoShowcase';
import { CourseLessons } from './components/CourseLessons';
import { PainAndTemplates } from './components/PainAndTemplates';
import { OfferFaqFooter } from './components/OfferFaqFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <NavbarHero />
      <main>
        {/* Funil: prova (antes/depois) → como funciona → dor → templates → aulas → conta/oferta */}
        <PromptToVideoShowcase />
        <ClaudeChatDemo />
        <PainAndTemplates />
        <CourseLessons />
        <OfferFaqFooter />
      </main>
    </div>
  );
}
