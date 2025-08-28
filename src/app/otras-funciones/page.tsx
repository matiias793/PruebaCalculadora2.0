'use client';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';
import OptionCard from "@/components/main/OptionCard";
import NavigationButtons from "@/components/shared/NavigationButtons";

const otrasOpciones = [
  {
    image: (
      <Image
        src="/images/actualiza-datos.png"
        fill
        style={{ objectFit: "cover" }}
        alt="Funcionarios"
        className="rounded-t-2xl"
      />
    ),
    title: 'Funcionarios',
    subtitle: 'Gestión de datos personales y uniformes',
    url: '/actualizar-datos'
  },
  {
    image: (
      <Image
        src="/images/admin-panel.png"
        fill
        style={{ objectFit: "cover" }}
        alt="Panel de Administrador"
        className="rounded-t-2xl"
      />
    ),
    title: 'Panel de Administrador',
    subtitle: 'Administración del sistema y usuarios',
    url: '/admin'
  }
];

const OtrasFunciones = () => {
  return (
    <div className="min-h-screen gradient-bg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Navegación */}
        <div className="mb-8">
          <NavigationButtons />
        </div>

        {/* Header */}
        <div className="text-center mb-12 fade-in">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            ⚙️ Otras Funciones
          </h1>
          
          <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Herramientas adicionales para la gestión y administración del sistema
          </p>
        </div>

        {/* Grid de opciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {otrasOpciones.map((option, index) => (
            <div key={option.title} className="fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <OptionCard {...option} />
            </div>
          ))}
        </div>

        {/* Elementos decorativos */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-accent-pink/20 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-10 w-16 h-16 bg-accent-green/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-accent-yellow/20 rounded-full blur-xl"></div>
      </div>
    </div>
  );
};

export default OtrasFunciones;
