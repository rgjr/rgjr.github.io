import { useState } from 'react';
import { Header } from './components/Header';
import { TopicPicker } from './components/TopicPicker';
import { Answer } from './components/Answer';
import { Projects } from './components/Projects';
import { Footer } from './components/Footer';
import { topics, type TopicKey } from './content';
import { topicFromUrl } from './topicFromUrl';
import styles from './App.module.css';

export const App = () => {
  const [topic, setTopic] = useState(() =>
    topicFromUrl(window.location.search)
  );
  const selectedTopic = topics.find(({ key }) => key === topic);
  const selectTopic = (key: TopicKey) => {
    if (key === topic) return;

    setTopic(key);
    window.history.replaceState(null, '', `?for=${key}`);
  };

  return (
    <>
      <Header />
      <main>
        <div className={styles.columns}>
          <TopicPicker selected={topic} onSelect={selectTopic} />
          {selectedTopic && <Answer topic={selectedTopic} />}
        </div>
        <Projects />
      </main>
      <Footer />
    </>
  );
};
