import { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const STYLE =
  'w-full rounded-lg border bg-white p-3 text-[#093A5D] transition focus:outline-none focus:border-[#093A5D] focus:ring-3 focus:ring-[#093A5D]/20 disabled:bg-gray-100';

// Champ avec son libellé toujours visible, une aide et une erreur facultatives.
// Avec des « options », il devient une liste déroulante.
const Champ = ({ label, name, type = 'text', aide, erreur, options, className = '', ...props }) => {
  const [visible, setVisible] = useState(false);
  const motDePasse = type === 'password';
  const description = erreur ? `${name}-erreur` : aide ? `${name}-aide` : undefined;
  const communs = {
    id: name,
    name,
    'aria-invalid': erreur ? true : undefined,
    'aria-describedby': description,
    className: `${STYLE} ${erreur ? 'border-[#C0392B]' : 'border-gray-300'} ${motDePasse ? 'pr-12' : ''}`,
    ...props,
  };

  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1 block text-sm font-medium text-[#093A5D]">
        {label}
      </label>
      {options ? (
        <select {...communs}>
          <option value="">Choisir</option>
          {options.map((option) => (
            <option key={option.id} value={option.id}>{option.nom ?? option.annee}</option>
          ))}
        </select>
      ) : (
        <div className="relative">
          <input type={motDePasse && visible ? 'text' : type} {...communs} />
          {motDePasse && (
            <button
              type="button"
              onClick={() => setVisible(!visible)}
              aria-label={`${visible ? 'Masquer' : 'Afficher'} : ${label}`}
              className="absolute inset-y-0 right-0 flex w-12 items-center justify-center rounded-lg text-gray-600 hover:text-[#093A5D] focus-visible:outline-2 focus-visible:outline-[#093A5D]"
            >
              {visible ? <FaEyeSlash className="h-5 w-5" /> : <FaEye className="h-5 w-5" />}
            </button>
          )}
        </div>
      )}
      {erreur ? (
        <p id={`${name}-erreur`} className="mt-1 text-sm text-[#C0392B]">{erreur}</p>
      ) : (
        aide && <p id={`${name}-aide`} className="mt-1 text-sm text-gray-600">{aide}</p>
      )}
    </div>
  );
};

export default Champ;
