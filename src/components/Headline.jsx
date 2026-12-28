// each word sits in an overflow-hidden wrapper so GSAP can slide it up
export default function Headline({ text, as: Tag = 'h2', className = '' }) {
  return (
    <Tag className={`headline ${className}`} data-words aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span className="word-wrap" key={`${word}-${i}`} aria-hidden="true">
          <span className="word">{word}</span>
        </span>
      ))}
    </Tag>
  );
}