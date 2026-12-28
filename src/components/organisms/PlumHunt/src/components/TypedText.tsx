import { LETTER_TIME, TYPING_START } from "../utils/typing";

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
