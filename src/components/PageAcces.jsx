import SymboleErp from './SymboleErp';

// Cadre commun aux pages de connexion et d'inscription.
const PageAcces = ({ accroche, titre, children }) => (
  <div className="min-h-screen bg-[#F7F9FC] font-poppins lg:grid lg:grid-cols-[5fr_7fr]">
    <style>
      {`
        .livre-page {
          transform-origin: 378px 0;
          animation: ouvrir-livre 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) both;
        }
        @keyframes ouvrir-livre {
          from { transform: scaleX(0.12); }
          to { transform: scaleX(1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .livre-page { animation: none; }
        }
      `}
    </style>

    <header className="bg-[#093A5D] text-white overflow-hidden lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col">
      <div className="flex items-center gap-3 px-4 py-4 sm:px-8 lg:p-12 lg:pb-0">
        <SymboleErp className="h-10 lg:hidden" />
        <p className="text-xl font-bold leading-tight lg:text-2xl">
          ERP<br />IUT DOUALA
        </p>
      </div>
      <p className="hidden px-12 pt-10 text-3xl font-bold leading-tight text-balance lg:block xl:text-4xl">
        {accroche}
      </p>
      <div className="relative hidden min-h-0 flex-1 lg:block">
        <SymboleErp anime className="absolute left-[22%] top-12 w-[95%] max-w-none" />
      </div>
    </header>

    <main className="flex justify-center px-4 py-8 sm:px-8 sm:py-12 lg:pt-37">
      <div className="w-full max-w-xl">
        <h1 className="mb-6 text-2xl font-bold text-[#093A5D] sm:text-3xl">{titre}</h1>
        {children}
      </div>
    </main>
  </div>
);

export default PageAcces;
