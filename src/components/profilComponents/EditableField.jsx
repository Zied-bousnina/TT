import { useState, useEffect, useRef } from 'react';

const EditableField = ({
  id,
  label,
  value,
  placeholder,
  onSave,
  modifText,
  validate,
  activeField,
  setActiveField,
}) => {
  const isEditing = activeField === id;
  const [inputValue, setInputValue] = useState(value);
  const [error, setError] = useState('');
  const errorTimeout = useRef(null);

  const handleSave = () => {
    const validationMessage = validate ? validate(inputValue) : '';
    if (validationMessage) {
      setError(validationMessage);
      if (errorTimeout.current) clearTimeout(errorTimeout.current);
      errorTimeout.current = setTimeout(() => setError(''), 5000);
      return;
    }

    onSave(inputValue);
    setActiveField(null);
    setError('');
  };

  const handleCancel = () => {
    setActiveField(null);
    setInputValue(value);
    setError('');
  };

  useEffect(() => {
    return () => {
      if (errorTimeout.current) clearTimeout(errorTimeout.current);
    };
  }, []);

  return (
    <div className="flex flex-col gap-2 w-full">
      {!isEditing ? (
        <div
          className="flex justify-between items-start border-t  w-full py-6"
          style={{ borderColor: 'rgba(242, 242, 242, 0.25)' }}
        >
          <div className="flex flex-col">
            <span className="text-sm font-medium">{label}</span>
            <span className="text-[rgba(242,242,242,0.5)] text-sm mt-1">
              {value}
            </span>
          </div>
          <button
            onClick={() => setActiveField(id)}
            className="text-sm text-[#A0A0A0] underline"
          >
            Modifier
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3 border-t border-[#2C2C2E] py-4">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm font-medium">{label}</p>
              <p className="text-xs text-[#A0A0A0] mt-1">{modifText}</p>
            </div>
            <button
              onClick={handleCancel}
              className="text-sm text-white underline"
            >
              Annuler
            </button>
          </div>

          <input
            type="text"
            className={`rounded-xl px-6 py-3 text-sm text-white outline-none border placeholder:text-[#A0A0A0] ${
              error ? 'bg-[#2C2C2E] border-red-500' : 'bg-grey85 border-white'
            }`}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={placeholder}
          />

          <p className="text-red-500 text-xs -mt-1">{error}</p>

          <button
            onClick={handleSave}
            className="bg-white text-black rounded-full px-6 py-3 text-sm w-fit"
          >
            Enregistrer
          </button>
        </div>
      )}
    </div>
  );
};

export default EditableField;
