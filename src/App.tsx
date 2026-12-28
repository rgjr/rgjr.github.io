import { useState } from 'react';
import { Header } from './components/Header';
import { TopicPicker } from './components/TopicPicker';
import { type TopicKey } from './content';

export const App = () => {
  const [topic, setTopic] = useState<TopicKey>('integrations');

  return (
    <>
      <Header />
      <main>
        <TopicPicker selected={topic} onSelect={setTopic} />
      </main>
    </>
  );
};
