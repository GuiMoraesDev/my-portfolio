const TYPING_START = 1.8;
const LETTER_TIME = 0.025;

export const TypedText = ({ text }: { text: string }) => (
  <>
    <span className="sr-only">{text}</span>
    <span aria-hidden>
      {[...text].map((letter, index) => (
        <span
          key={index}
          className="typed-letter"
          style={{ animationDelay: `${TYPING_START + index * LETTER_TIME}s` }}
        >
          {letter}
        </span>
      ))}
    </span>
  </>
);
