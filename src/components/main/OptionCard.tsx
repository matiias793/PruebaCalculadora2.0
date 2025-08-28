import Link from "next/link";

interface Props {
    image: JSX.Element,
    title: string;
    subtitle?: string;
    url: string;
}

const OptionCard = ( { image, title, subtitle, url }: Props ) => {
  return (
    <Link href={url} passHref>
      <div className="group relative overflow-hidden card-modern h-full">
        {/* Imagen */}
        <div className="relative h-48 sm:h-56 overflow-hidden">
          {image}
          {/* Overlay de hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-accent-green/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Icono de flecha */}
          <div className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300 shadow-modern">
            <svg className="w-5 h-5 text-accent-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Contenido */}
        <div className="p-6 sm:p-8">
          <h3 className="text-xl sm:text-2xl font-semibold text-text-primary mb-2 group-hover:text-accent-green transition-colors duration-200">
            {title}
          </h3>
          
          {subtitle && (
            <p className="text-text-secondary leading-relaxed">
              {subtitle}
            </p>
          )}
          
          {/* Indicador de acción */}
          <div className="mt-4 flex items-center text-accent-green text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-1 group-hover:translate-y-0 transition-all duration-200">
            <span>Explorar</span>
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>

        {/* Efecto de brillo en hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-accent-green/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
      </div>
    </Link>
  )
}

export default OptionCard