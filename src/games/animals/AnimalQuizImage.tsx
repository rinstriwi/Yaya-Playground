type Props = {
  animalId: string;
  name: string;
  className?: string;
};

/** Static, fully-coloured animal artwork for the animal-name guessing game. */
export default function AnimalQuizImage({ animalId, name, className = '' }: Props) {
  return (
    <img
      src={`/images/animals_quiz/${animalId}.png`}
      alt={`Gambar ${name}`}
      className={className}
      loading="lazy"
      draggable={false}
    />
  );
}
