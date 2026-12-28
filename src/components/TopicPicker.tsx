import { intro, topics, type TopicKey } from '../content';
import styles from './TopicPicker.module.css';

interface TopicPickerProps {
  selected: TopicKey;
  onSelect: (key: TopicKey) => void;
}

export const TopicPicker = ({ selected, onSelect }: TopicPickerProps) => {
  return (
    <div className={styles.picker}>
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
