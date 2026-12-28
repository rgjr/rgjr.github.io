import { type Topic } from '../content';
import styles from './Answer.module.css';

interface AnswerProps {
  topic: Topic;
}

export const Answer = ({ topic }: AnswerProps) => {
  return (
    <div className={styles.answer} aria-live="polite">
      <p>{topic.answer}</p>
      <dl>
        {topic.evidence.map((item) => (
          <div key={item.where}>
            <dt>{item.where}</dt>
            <dd>{item.what}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
};
