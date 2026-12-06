/**
 * The document a customer gets before work starts, shown as an example. Amounts are
 * illustrative and stay inside the ranges in data/prices.ts.
 */
const rows = [
  { work: "Atskira linija kaitlentei", qty: "1 vnt.", price: 110, total: 110 },
  { work: "Nauji lizdai prie darbastalio", qty: "4 vnt.", price: 65, total: 260 },
  { work: "Šviestuvų montavimas", qty: "3 vnt.", price: 40, total: 120 },
  { work: "Medžiagos: kabeliai, dėžutės, automatai", qty: "", price: 0, total: 185 },
];
const sum = rows.reduce((a, r) => a + r.total, 0);

export default function EstimateSample() {
  return (
    <figure className="relative bg-white px-5 pt-6 pb-7 shadow-[0_2px_0_var(--color-line),0_24px_48px_-32px_rgba(16,29,48,0.45)] sm:px-9 sm:pt-9 sm:pb-10">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="font-display text-4xl font-extrabold text-navy">Sąmata</span>
        <span className="text-sm text-muted">Pavyzdys (DEMO): virtuvės elektros darbai</span>
      </figcaption>
      <table className="mt-5 w-full text-left">
        <thead className="text-sm text-muted">
          <tr className="border-b-2 border-navy">
            <th scope="col" className="py-2 font-medium">Darbas</th>
            <th scope="col" className="py-2 pl-3 text-right font-medium">Kiekis</th>
            <th scope="col" className="hidden py-2 pl-3 text-right font-medium sm:table-cell">Kaina</th>
            <th scope="col" className="py-2 pl-3 text-right font-medium">Suma</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.work} className="border-b border-line">
              <th scope="row" className="py-3 font-normal text-ink">{r.work}</th>
              <td className="py-3 pl-3 text-right whitespace-nowrap text-muted">{r.qty}</td>
              <td className="hidden py-3 pl-3 text-right whitespace-nowrap text-muted sm:table-cell">{r.price ? `${r.price} €` : ""}</td>
              <td className="py-3 pl-3 text-right font-semibold whitespace-nowrap text-navy">{r.total} €</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={2} className="pt-4 font-display text-2xl font-extrabold text-navy">Iš viso</th>
            <td className="hidden sm:table-cell" />
            <td className="pt-4 text-right font-display text-3xl font-extrabold whitespace-nowrap text-navy">{sum} €</td>
          </tr>
        </tfoot>
      </table>
      <p className="mt-5 text-sm text-muted">Jei darbų metu paaiškėja, kad reikia daugiau, pirmiausia suderiname naują sumą su jumis.</p>
    </figure>
  );
}
