interface IndustryCardProps {
  title: string;
  description: string;
  icon?: string;
}

export default function IndustryCard({ 
  title, 
  description, 
  icon = "🏢" 
}: IndustryCardProps) {
  return (
    <div className="group bg-zinc-900 border border-zinc-800 hover:border-orange-500/40 rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1">
      <div className="text-4xl mb-6 transition-transform group-hover:scale-110 duration-300">
        {icon}
      </div>
      
      <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-orange-400 transition-colors">
        {title}
      </h3>
      
      <p className="text-zinc-400 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  );
}