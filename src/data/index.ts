import type { DeckDefinition, Flashcard } from '../types/flashcards';
import data_css from './data_css.json';

export const DECKS: DeckDefinition[] = [
  {
    id: 'data_css',
    title: 'CSS',
    accent: '#c084fc',
    cards: data_css as Flashcard[],
  },
  // {
  //   id: 'data_01',
  //   title: 'TypeScript',
  //   accent: '#3b82f6',
  //   cards: data01 as Flashcard[],
  // },
];

export function getDeckById(id: string): DeckDefinition | undefined {
  return DECKS.find((d) => d.id === id);
}