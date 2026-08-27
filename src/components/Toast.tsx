import { useEffect } from "react";
import { CheckCircle, XCircle, Info, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export interface ToastMessage {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export default function Toast({ toast, onDismiss }: ToastProps) {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onDismiss();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast, onDismiss]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 20, x: "-50%" }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 bg-[#111019] border border-white/10 px-5 py-3.5 rounded-2xl shadow-xl shadow-black/40 min-w-[300px] max-w-md"
        >
          {/* Toast Icon */}
          {toast.type === "success" && (
            <div className="bg-emerald-500/10 p-1.5 rounded-lg border border-emerald-500/20">
              <CheckCircle className="w-5 h-5 text-emerald-400" />
            </div>
          )}
          {toast.type === "error" && (
            <div className="bg-red-500/10 p-1.5 rounded-lg border border-red-500/20">
              <XCircle className="w-5 h-5 text-red-400" />
            </div>
          )}
          {toast.type === "info" && (
            <div className="bg-blue-500/10 p-1.5 rounded-lg border border-blue-500/20">
              <Info className="w-5 h-5 text-blue-400" />
            </div>
          )}

          {/* Toast Message */}
          <p className="text-sm font-semibold text-white flex-grow mr-2">
            {toast.message}
          </p>

          {/* Close button */}
          <button
            onClick={onDismiss}
            className="text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
