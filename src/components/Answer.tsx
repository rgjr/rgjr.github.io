import { type Topic } from '../content';

interface AnswerProps {
  topic: Topic;
}

export const Answer = ({ topic }: AnswerProps) => {
  return (
    <div aria-live="polite">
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
