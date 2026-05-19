import React from 'react';
import { FiAlertCircle, FiCheckCircle, FiInfo } from 'react-icons/fi';

const Alert = ({ type = 'info', message, onClose }) => {
  const alertStyles = {
    error: 'bg-red-100 border-red-400 text-red-700',
    success: 'bg-green-100 border-green-400 text-green-700',
    info: 'bg-blue-100 border-blue-400 text-blue-700',
  };

  const icons = {
    error: <FiAlertCircle className="w-5 h-5" />,
    success: <FiCheckCircle className="w-5 h-5" />,
    info: <FiInfo className="w-5 h-5" />,
  };

  return (
    <div className={`${alertStyles[type]} border-l-4 p-4 flex items-center gap-3 rounded`}>
      {icons[type]}
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="ml-auto font-bold hover:opacity-70"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default Alert;
