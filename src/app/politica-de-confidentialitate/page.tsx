import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Politica de confidențialitate | Smash Padel Focșani",
  description:
    "Politica de confidențialitate pentru site-ul Smash Padel Focșani privind datele colectate, scopurile prelucrării și drepturile utilizatorilor.",
};

const sections = [
  {
    title: "1. Cine suntem",
    content: [
      "Această politică descrie modul în care sunt tratate datele personale în contextul utilizării site-ului smashpadel.ro, operat sub brandul Smash Padel Focșani.",
      "Pentru solicitări privind confidențialitatea, ne poți contacta la adresa contact@smashpadel.ro, la numărul +40 747 287 989 sau la locația Bd. București nr. 16A, Focșani, Vrancea.",
    ],
  },
  {
    title: "2. Ce date pot fi vizate",
    content: [
      "În funcție de modul în care interacționezi cu site-ul, pot fi vizate date precum numele, adresa de email, conținutul mesajului transmis, date tehnice despre dispozitiv sau informații rezultate din accesarea unor servicii terțe integrate prin link-uri sau iframe-uri.",
      "În forma actuală a site-ului, formularul de contact afișat are rol de interfață și nu transmite automat datele introduse către un server dedicat al operatorului printr-un flux activ de procesare. Dacă această funcționalitate va fi activată ulterior, politica va fi actualizată corespunzător.",
    ],
  },
  {
    title: "3. Scopurile utilizării datelor",
    content: [
      "Datele pot fi utilizate pentru a răspunde solicitărilor primite prin canalele de contact, pentru administrarea site-ului, pentru îmbunătățirea experienței utilizatorilor și pentru protejarea securității serviciilor online.",
      "Nu folosim datele personale pentru decizii automate și nu urmărim crearea unor profiluri comerciale complexe prin intermediul acestui site de prezentare.",
    ],
  },
  {
    title: "4. Temeiuri și divulgare",
    content: [
      "Prelucrarea datelor se poate baza, după caz, pe interesul legitim de a administra și securiza site-ul, pe demersurile efectuate la cererea persoanei vizate sau pe obligații legale aplicabile.",
      "Datele nu sunt vândute. Ele pot fi însă accesate de furnizori tehnici implicați în găzduirea site-ului sau de servicii terțe utilizate pentru funcționalități specifice, în măsura necesară furnizării acestor servicii.",
    ],
  },
  {
    title: "5. Servicii terțe și cookies",
    content: [
      "Site-ul poate include sau trimite către servicii terțe, precum Google Maps, Playtomic, Google Fonts sau rețele sociale. Aceste servicii pot avea propriile politici de confidențialitate și propriile mecanisme de cookies sau monitorizare.",
      "Te încurajăm să consulți politicile acestor terți înainte de a folosi serviciile lor. Utilizarea lor se face conform termenilor și politicilor stabilite de fiecare operator terț.",
    ],
  },
  {
    title: "6. Drepturile tale",
    content: [
      "În condițiile prevăzute de legislația aplicabilă, poți solicita acces la datele tale, rectificarea lor, ștergerea, restricționarea prelucrării, opoziția la prelucrare sau portabilitatea datelor, acolo unde aceste drepturi sunt aplicabile.",
      "De asemenea, ai dreptul să te adresezi autorității competente de supraveghere dacă consideri că drepturile tale au fost încălcate.",
    ],
  },
  {
    title: "7. Actualizări",
    content: [
      "Ne rezervăm dreptul de a actualiza această politică de confidențialitate ori de câte ori este necesar pentru a reflecta schimbări legislative, tehnice sau operaționale. Versiunea publicată pe site este cea aplicabilă la momentul consultării.",
    ],
  },
] as const;

export default function PoliticaDeConfidentialitatePage() {
  return (
    <LegalPage
      title="Politica de confidențialitate"
      updatedAt="8 mai 2026"
      intro="Această pagină explică, într-o formă clară și accesibilă, ce date pot fi implicate atunci când vizitezi site-ul Smash Padel Focșani și care sunt drepturile tale în legătură cu acestea."
      sections={[...sections]}
    />
  );
}
