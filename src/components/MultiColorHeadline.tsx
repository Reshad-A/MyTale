type MultiColorHeadlineProps = {
  text: string;
  className?: string;
};

export function MultiColorHeadline({ text, className }: MultiColorHeadlineProps) {
  const words = text.split(' ');

  return (
    <h1 className={className}>
      {words.map((word, index) => (
        <span className={`hero-title-word hero-title-word--${index % 4}`} key={`${word}-${index}`}>
          {word}{' '}
        </span>
      ))}
    </h1>
  );
}
