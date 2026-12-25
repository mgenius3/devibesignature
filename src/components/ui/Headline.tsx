/** Headline text with one word written in the red signature script. */
export function Headline({ title, redWord }: { title: string; redWord: string }) {
  const at = title.indexOf(redWord);
  if (at < 0) return title;
  return (
    <>
      {title.slice(0, at)}
      <span className="signed">{redWord}</span>
      {title.slice(at + redWord.length)}
    </>
  );
}
