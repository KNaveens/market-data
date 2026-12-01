import type { Quote } from "../types";
import { formatDate } from "../utils/formatDate";

export function Brief({ quote }: { quote: Quote }) {
  return (
    <section>
      <h2>{quote.symbol}</h2>
      <p>{quote.price.toFixed(2)}</p>
      <p>{formatDate(quote.date)}</p>
    </section>
  );
}
