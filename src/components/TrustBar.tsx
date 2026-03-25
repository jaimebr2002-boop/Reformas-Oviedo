export default function TrustBar() {
  return (
    <div className="bg-white py-6 shadow-sm relative z-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center items-center gap-x-8 gap-y-4 text-sm md:text-base font-medium text-corp-blue/80">
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-elec-blue" />
          Financiación disponible
        </span>
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-elec-blue" />
          Presupuesto sin compromiso
        </span>
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-elec-blue" />
          Garantía total
        </span>
        <span className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-elec-blue" />
          Más de 15 años en Asturias
        </span>
      </div>
    </div>
  );
}
