// Symbole du logo redessiné en vectoriel : le fichier logo_erp.png est trop petit pour être agrandi.
const SymboleErp = ({ className = '', anime = false }) => (
  <svg viewBox="80 64 750 960" className={className} aria-hidden="true" focusable="false">
    <g className={anime ? 'livre-page' : undefined}>
      <path fill="#F2EDE7" d="M378 190 672 72v263l150-53v553l-450 180z" />
      <path fill="#093A5D" d="M402 518 760 375v417L402 932z" />
    </g>
    <g className={anime ? 'livre-page' : undefined}>
      <path fill="#F2EDE7" d="M379 190 88 72v758l232 90c30 10 45 45 52 95l7-3z" />
      <path fill="#F49100" d="M150 170 343 248v614l-193-77z" />
      <path fill="#093A5D" d="m200 318 90 32v110l-90-32zM200 507l90 31v110l-90-36z" />
    </g>
  </svg>
);

export default SymboleErp;
