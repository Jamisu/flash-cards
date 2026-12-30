export type CodeTokenType = 'cm' | 'sel' | 'prop' | 'val' | 'kw' | 'plain' | 'br';

export interface CodeToken {
  type: CodeTokenType;
  text?: string;
}

export interface Flashcard {
  id: string;
  topic: string;
  subtitle: string;
  accent: string;
  front: string;
  frontCode: CodeToken[] | null;
  back: string;
  backCode: CodeToken[];
}

export interface DeckDefinition {
  id: string;       // np. "data_css"
  title: string;    // np. "CSS"
  accent: string;   // kolor ramki / postępu
  cards: Flashcard[];
}