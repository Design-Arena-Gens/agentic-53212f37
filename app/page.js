import Products from "../components/Products";

export const revalidate = 3600; // cache SSR page for 1 hour

export default async function Page() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 pt-14 pb-10 md:pt-20 md:pb-16">
          <div className="grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-7">
              <h2 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight">
                Cat?logo de productos con est?tica editorial
              </h2>
            </div>
            <div className="md:col-span-5 text-zinc-600">
              <p className="text-base md:text-lg">
                Explor? los productos de PromeChi en un formato tipo revista. B?squeda
                instant?nea y dise?o cuidado para descubrir mejor.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="catalogo" className="relative">
        <div className="mx-auto max-w-7xl px-6 py-8 md:py-12">
          <Products />
        </div>
      </section>
    </>
  );
}
