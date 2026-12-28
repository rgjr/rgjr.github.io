import { useState } from 'react';
import { Header } from './components/Header';
import { TopicPicker } from './components/TopicPicker';
import { Answer } from './components/Answer';
import { topics, type TopicKey } from './content';

export const App = () => {
  const [topic, setTopic] = useState<TopicKey>('integrations');
  const selectedTopic = topics.find(({ key }) => key === topic);

  return (
    <>
      <Header />
      <main>
        <TopicPicker selected={topic} onSelect={setTopic} />
        {selectedTopic && <Answer topic={selectedTopic} />}
      </main>
    </>
  );
};
