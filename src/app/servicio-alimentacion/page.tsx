import Image from "next/image";
import OptionCard from "@/components/main/OptionCard";
import NavigationButtons from "@/components/shared/NavigationButtons";

const options = [
  {
    image: (
      <Image
        src="/images/merienda.jpg"
        fill
        style={{ objectFit: "cover" }}
        alt="Desayunos y meriendas"
        className="rounded-t-2xl"
      />
    ),
    title: 'Desayunos y meriendas',
    subtitle: 'Recetas nutritivas para comenzar el día',
    url: '/desayunos-meriendas'
  },
  {
    image: (
      <Image
        src="/images/almuerzo.jpg"
        fill
        style={{ objectFit: "cover" }}
        alt="Almuerzos y cenas"
        className="rounded-t-2xl"
      />
    ),
    title: 'Almuerzos y cenas',
    subtitle: 'Platos principales balanceados',
    url: '/almuerzos-cenas'
  },
  {
    image: (
      <Image
        src="/images/copa-leche.jpg"
        fill
        style={{ objectFit: "cover" }}
        alt="Copa de leche"
        className="rounded-t-2xl"
      />
    ),
    title: 'Copa de Leche',
    subtitle: 'Programas especiales de nutrición',
    url: '/copa-leche'
  },
  {
    image: (
      <Image
        src="/images/menu-semanal.png"
        fill
        style={{ objectFit: "cover" }}
        alt="Menú semanal"
        className="rounded-t-2xl"
      />
    ),
    title: 'Planificación semanal',
    subtitle: 'Organiza tus menús semanales',
    url: '/menu-semanal',
  }
];

export default function ServicioAlimentacion() {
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
            🍽️ Servicio de Alimentación
          </h1>
          
          <p className="text-lg sm:text-xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            Descubre nuestras recetas especializadas y herramientas de planificación
          </p>
        </div>

        {/* Grid de opciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
          {options.map((option, index) => (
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
}
