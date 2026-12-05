/** Indicativos que ofrece el formulario de pago. */
export const COUNTRIES: { code: string; dial: string; name: string }[] = [
  { code: "CO", dial: "+57", name: "Colombia" },
  { code: "US", dial: "+1", name: "Estados Unidos / United States" },
  { code: "MX", dial: "+52", name: "México" },
  { code: "ES", dial: "+34", name: "España" },
  { code: "PE", dial: "+51", name: "Perú" },
  { code: "EC", dial: "+593", name: "Ecuador" },
  { code: "PA", dial: "+507", name: "Panamá" },
  { code: "CL", dial: "+56", name: "Chile" },
  { code: "AR", dial: "+54", name: "Argentina" },
  { code: "VE", dial: "+58", name: "Venezuela" },
  { code: "BR", dial: "+55", name: "Brasil" },
  { code: "CR", dial: "+506", name: "Costa Rica" },
];

/** País (ISO de dos letras) del indicativo del celular; Colombia si no se reconoce. */
export function countryOfDial(dial: string | undefined): string {
  return COUNTRIES.find((c) => c.dial === dial)?.code ?? "CO";
}
