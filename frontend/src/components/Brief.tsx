type BriefProps = {
  date: string;
  summary: string;
};

export function Brief({ date, summary }: BriefProps) {
  return (
    <section>
      <h2>{date}</h2>
      <p>{summary}</p>
    </section>
  );
}
