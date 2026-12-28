import { topics, type TopicKey } from './content';

const aliases = new Map<string, TopicKey>([
  ['fintech', 'industry'],
  ['logistics', 'industry'],
  ['healthcare', 'industry'],
  ['ecommerce', 'industry'],
  ['react', 'frontend']
]);

export const topicFromUrl = (search: string): TopicKey => {
  const requested = new URLSearchParams(search).get('for') ?? '';
  const match = topics.find(({ key }) => key === requested);

  return match?.key ?? aliases.get(requested) ?? 'integrations';
};
