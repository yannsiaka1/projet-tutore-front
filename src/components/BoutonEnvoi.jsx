import { FaSpinner } from 'react-icons/fa';

const BoutonEnvoi = ({ enCours, texteEnCours, children, ...props }) => (
  <button
    type="submit"
    disabled={enCours}
    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#093A5D] px-6 py-3 font-semibold text-white transition hover:bg-[#072C47] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#093A5D] disabled:cursor-not-allowed disabled:opacity-60"
    {...props}
  >
    {enCours && <FaSpinner className="h-5 w-5 animate-spin" />}
    {enCours ? texteEnCours : children}
  </button>
);

export default BoutonEnvoi;
