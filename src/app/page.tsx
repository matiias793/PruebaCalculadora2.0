import Image from "next/image";
import logo from '@/assets/images/iconoazul.png';
import OptionCard from "@/components/main/OptionCard";

const options = [
  {
    image: (
      <Image
        src="/images/servicio.jpg"
        fill
        style={{ objectFit: "cover" }}
        alt="Servicio de alimentación"
        className="rounded-t-2xl"
      />
    ),
    title: 'Servicio de alimentación',
    subtitle: 'Recetas y planificación de comidas',
    url: '/servicio-alimentacion'
  },
  {
    image: (
      <Image
        src="/images/otras.png"
        fill
        style={{ objectFit: "cover" }}
        alt="Otras funciones"
        className="rounded-t-2xl"
      />
    ),
    title: 'Otras funciones',
    subtitle: 'Administración y gestión',
    url: '/otras-funciones',
  }
];

export default function Home() {
  return (
    <div className="min-h-screen gradient-bg">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Header */}
        <div className="text-center mb-12 fade-in">
          <div className="flex justify-center mb-6">
            <div className="relative">
              <Image
                src={logo}
                width={120}
                height={120}
                alt="Logo"
                className="sm:w-[140px] sm:h-[140px] drop-shadow-lg bounce-gentle"
              />
              <div className="absolute inset-0 bg-accent-green/20 rounded-full blur-xl"></div>
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Calculadora de Ingredientes
          </h1>
          
          <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
            Gestión de recetas y planificación de comidas
          </p>
        </div>

        {/* Opciones principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
          {options.map((option, index) => (
            <div key={option.title} className="fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <OptionCard {...option} />
            </div>
          ))}
        </div>

        {/* Footer informativo */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/80 backdrop-blur-sm rounded-full border border-accent-green/30 shadow-modern">
            <div className="w-3 h-3 bg-accent-green rounded-full pulse-warm"></div>
            <span className="text-sm text-text-secondary font-medium">Sistema de gestión integral</span>
          </div>
        </div>

        {/* Elementos decorativos */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-accent-pink/20 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-10 w-16 h-16 bg-accent-green/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-accent-yellow/20 rounded-full blur-xl"></div>
      </div>
    </div>
  );
}
