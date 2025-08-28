'use client';

import { IoArrowBackCircle } from "react-icons/io5";
import { FaHome } from "react-icons/fa";
import Link from "next/link";

interface NavigationButtonsProps {
  showBack?: boolean;
  showHome?: boolean;
  homeUrl?: string;
}

const NavigationButtons = ({ 
  showBack = true, 
  showHome = true, 
  homeUrl = "/" 
}: NavigationButtonsProps) => {
  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="flex items-center gap-3">
      {showBack && (
        <button
          onClick={handleBack}
          className="group flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-xl border border-accent-green/30 hover:bg-white hover:shadow-modern-hover transition-all duration-200"
          title="Volver atrás"
        >
          <IoArrowBackCircle className="text-2xl text-accent-green group-hover:text-accent-warm transition-colors duration-200" />
          <span className="text-sm font-medium text-text-primary hidden sm:block">Volver</span>
        </button>
      )}
      
      {showHome && (
        <Link
          href={homeUrl}
          className="group flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-xl border border-accent-green/30 hover:bg-white hover:shadow-modern-hover transition-all duration-200"
          title="Ir al inicio"
        >
          <FaHome className="text-xl text-accent-green group-hover:text-accent-warm transition-colors duration-200" />
          <span className="text-sm font-medium text-text-primary hidden sm:block">Inicio</span>
        </Link>
      )}
    </div>
  );
};

export default NavigationButtons;
