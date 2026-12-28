import { useState } from 'react';
import { Header } from './components/Header';
import { TopicPicker } from './components/TopicPicker';
import { Answer } from './components/Answer';
import { Projects } from './components/Projects';
import { Footer } from './components/Footer';
import { topics, type TopicKey } from './content';
import styles from './App.module.css';

export const App = () => {
  const [topic, setTopic] = useState<TopicKey>('integrations');
  const selectedTopic = topics.find(({ key }) => key === topic);

  return (
    <>
      <Header />
      <main>
        <div className={styles.columns}>
          <TopicPicker selected={topic} onSelect={setTopic} />
          {selectedTopic && <Answer topic={selectedTopic} />}
        </div>
        <Projects />
      </main>
      <Footer />
    </>
  );
};
