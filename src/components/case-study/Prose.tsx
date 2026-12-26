interface ProseProps {
  text: string | string[];
}

/** Story text, in the same style as the About section. */
export function Prose({ text }: ProseProps) {
  return (
    <div data-rise className="flex max-w-[760px] flex-col text-pretty gap-4 text-[18px] leading-[1.5] text-mist lg:text-[20px]">
      {[text].flat().map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
