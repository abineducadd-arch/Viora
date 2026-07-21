import React, { useEffect } from 'react';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const icons = {
  success: <CheckCircle size={16} className="text-green-600 shrink-0" />,
  error: <AlertCircle size={16} className="text-red-500 shrink-0" />,
  info: <Info size={16} className="text-gold shrink-0" />,
};

const ToastNotification = () => {
  const { toasts, removeToast } = useToast();

  return (
    <div className="fixed bottom-6 right-6 z-[500] flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-ivory border border-espresso/10 shadow-xl px-5 py-4 flex items-start gap-3 animate-[slideInRight_0.3s_ease-out]"
        >
          {icons[toast.type] || icons.info}
          <p className="flex-1 text-sm font-sans text-espresso leading-relaxed">{toast.message}</p>
          <button
            onClick={() => removeToast(toast.id)}
            className="text-espresso/30 hover:text-espresso transition-colors ml-1"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastNotification;
