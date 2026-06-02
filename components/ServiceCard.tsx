import Link from 'next/link';

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  href?: string;
}

export default function ServiceCard({ 
  title, 
  description, 
  icon, 
  href = "/services" 
}: ServiceCardProps) {
  return (
    <Link 
      href={href}
      className="group bg-zinc-900 border border-zinc-800 hover:border-orange-500/50 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-orange-500/10 flex flex-col h-full"
    >
      <div className="text-5xl mb-6 transition-transform group-hover:scale-110 duration-300">
        {icon}
      </div>
      
      <h3 className="text-2xl font-semibold mb-4 text-white group-hover:text-orange-400 transition-colors">
        {title}
      </h3>
      
      <p className="text-zinc-400 leading-relaxed flex-grow">
        {description}
      </p>
      
      <div className="mt-8 text-orange-400 text-sm font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
        Learn More 
        <span className="text-lg transition-transform group-hover:translate-x-1">→</span>
      </div>
    </Link>
  );
}