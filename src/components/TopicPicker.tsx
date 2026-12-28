import { intro, topics, type TopicKey } from '../content';

interface TopicPickerProps {
  selected: TopicKey;
  onSelect: (key: TopicKey) => void;
}

export const TopicPicker = ({ selected, onSelect }: TopicPickerProps) => {
  return (
    <div>
      <p>{intro}</p>
      <h1>What are you hiring for?</h1>
      {topics.map((topic) => (
        <button
          key={topic.key}
          type="button"
          aria-pressed={topic.key === selected}
          onClick={() => onSelect(topic.key)}
        >
          {topic.name}
        </button>
      ))}
    </div>
  );
};
