import type { DeckDefinition, Flashcard } from '../types/flashcards';
import data_css from './data_CSS.json';
import data_html from './data_HTML.json';
import data_js from './data_JS.json';
import data_ts from './data_TS.json';

export const DECKS: DeckDefinition[] = [
  {
    id: 'data_01',
    title: 'CSS',
    accent: '#c084fc',
    cards: data_css as Flashcard[],
  },
  {
    id: 'data_02',
    title: 'TypeScript',
    accent: '#3b82f6',
    cards: data_ts as Flashcard[],
  },
  {
    id: 'data_03',
    title: 'JavaScript',
    accent: '#facc15',
    cards: data_js as Flashcard[],
  },
  {
    id: 'data_04',
    title: 'HTML',
    accent: '#fb923c',
    cards: data_html as Flashcard[],
  },
];

export function getDeckById(id: string): DeckDefinition | undefined {
  return DECKS.find((d) => d.id === id);
}