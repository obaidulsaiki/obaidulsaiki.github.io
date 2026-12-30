const gap = 8;
const top = 48;
const height = 27;

/** The same sentence twice. Words with the same number mean the same. */
const sentences = [
  [
    { word: 'মেশিন', width: 62, pair: 1 },
    { word: 'এখন', width: 54, pair: 2 },
    { word: 'বাংলা', width: 56, pair: 3 },
    { word: 'ভাষা', width: 50 },
    { word: 'বোঝে', width: 56, pair: 4 },
  ],
  [
    { word: 'Machines', width: 82, pair: 1 },
    { word: 'now', width: 48, pair: 2 },
    { word: 'understand', width: 96, pair: 4 },
    { word: 'Bangla', width: 66, pair: 3 },
  ],
];

let x = 0;
const words = sentences.flatMap((sentence, language) => {
  const placed = sentence.map((item) => {
    const word = { ...item, pair: 'pair' in item ? item.pair : undefined, language, x };
    x += item.width + gap;
    return word;
  });
  x += gap * 2;
  return placed;
});
const loop = x;

/** Joins each Bangla word to its English word, with a curve above the sentence. */
const links = words
  .filter((word) => word.language === 0 && word.pair)
  .map((from) => {
    const to = words.find((word) => word.language === 1 && word.pair === from.pair)!;
    const start = from.x + from.width / 2;
    const end = to.x + to.width / 2;
    // Longer links rise higher, but never past the top of the drawing.
    const peak = top - 34 - 24 * ((end - start) / loop);
    return { pair: from.pair!, start, end, peak };
  });

/** Words of two languages, joined by meaning. */
export default function LanguageTrace() {
  return (
    <div className="cyber-trace is-language" aria-hidden="true">
      <svg viewBox={`0 0 ${loop * 2} 80`}>
        {[0, loop].map((shift) => (
          <g key={shift}>
            {links.map(({ pair, start, end, peak }) => {
              const d = `M${start + shift} ${top}C${start + shift} ${peak} ${end + shift} ${peak} ${end + shift} ${top}`;
              return (
                <g key={pair}>
                  <path className="link" d={d} />
                  <path className="pulse" pathLength={100} d={d} style={{ animationDelay: `${pair * -0.9}s` }} />
                </g>
              );
            })}
            {words.map((word) => (
              <g key={word.x} className={word.language === 0 ? 'bangla' : 'english'}>
                <rect x={word.x + shift + 0.75} y={top} width={word.width - 1.5} height={height} />
                <text x={word.x + shift + word.width / 2} y={top + height / 2} textAnchor="middle" dominantBaseline="central">
                  {word.word}
                </text>
              </g>
            ))}
          </g>
        ))}
      </svg>
    </div>
  );
}
