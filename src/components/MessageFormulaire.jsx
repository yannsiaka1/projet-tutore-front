import { FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

const STYLES = {
  erreur: 'border-[#C0392B] bg-red-50 text-[#C0392B]',
  succes: 'border-[#27AE60] bg-green-50 text-green-900',
};

const MessageFormulaire = ({ type = 'erreur', children }) => {
  const Icone = type === 'erreur' ? FaExclamationTriangle : FaCheckCircle;

  return (
    <div role={type === 'erreur' ? 'alert' : 'status'} className={`flex gap-3 rounded-lg border p-4 text-sm ${STYLES[type]}`}>
      <Icone className="h-5 w-5 shrink-0" />
      <div>{children}</div>
    </div>
  );
};

export default MessageFormulaire;
