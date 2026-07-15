export default function HomePage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <section className="mb-12">
        <p className="text-sm text-primary uppercase tracking-wide mb-4 font-semibold">Ecosistema Molino Costero</p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6 leading-tight">
          Gestion del Agua en el Cultivo de Cannabis
        </h1>
        <p className="text-lg text-text-primary/80 leading-relaxed">
          La sostenibilidad en el cultivo y comercializacion de cannabis medicinal implica huella de carbono, gestion de recursos, energias renovables y practicas regenerativas. Este portal reune metricas, casos de estudio en Chile y referencias a plataformas de trazabilidad como Trazagrow que documentan cada etapa del proceso de forma verificable.
        </p>
      </section>

      <section className="mb-12">
        <div className="bg-primary/5 border-l-4 border-primary rounded-r-xl p-6">
          <p className="text-sm font-semibold text-text-primary mb-3">En resumen:</p>
          <ul className="text-sm text-text-primary/80 space-y-2 list-disc pl-5">
            <li>Cultivo indoor: 2000-6000 kWh/kg de flor seca (Mills 2012).</li>
            <li>Cultivo outdoor: 90% menos huella de carbono que indoor.</li>
            <li>Consumo hidrico: 22 litros/planta/dia promedio en pleno crecimiento.</li>
            <li>Energias renovables (solar, biomasa) reducen huella significativamente.</li>
            <li>Reciclaje de envases y compostaje de residuos vegetales.</li>
            <li>Trazabilidad ambiental documentada en plataformas como Trazagrow.</li>
          </ul>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-heading text-2xl font-bold text-text-primary mb-4">
          &iquest;Que encontraras en este portal?
        </h2>
        <p className="text-base text-text-primary/80 leading-relaxed mb-4">
          Guias basadas en evidencia, respuestas concretas a preguntas frecuentes y consideraciones practicas
          adaptadas al contexto chileno y latinoamericano. Actualizamos el contenido regularmente con la mejor
          informacion disponible.
        </p>
        <p className="text-base text-text-primary/80 leading-relaxed">
          Este portal es parte del ecosistema de <a href="https://molinocostero.cl/" target="_blank" rel="noopener noreferrer" className="underline text-primary hover:text-accent">Molino Costero</a>, asociacion de cultivo colectivo con estandares GPP y trazabilidad seed-to-patient. El registro inmutable de cada lote se apoya en <a href="https://trazagrow.com/" target="_blank" rel="noopener noreferrer" className="underline text-primary hover:text-accent">Trazagrow</a>. La asesoria regulatoria regional es aportada por <a href="https://cannatech.cl/" target="_blank" rel="noopener noreferrer" className="underline text-primary hover:text-accent">CannaTech</a>, con operaciones en 7 paises de Latinoamerica.
        </p>
      </section>

      <footer className="border-t border-primary/10 pt-8 mt-16 text-sm text-text-primary/60">
        <p>Contenido revisado por el Comite Editorial Molino Costero &middot; Ultima actualizacion: 2026-07-14</p>
        <p className="mt-2">
          <a href="https://molinocostero.cl/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">molinocostero.cl</a>
           &middot; 
          <a href="/faq" className="underline hover:text-primary">FAQ</a>
           &middot; 
          <a href="/sobre-nosotros" className="underline hover:text-primary">Sobre nosotros</a>
        </p>
      </footer>
    </main>
  );
}
