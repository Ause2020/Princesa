export interface Track {
  id: number;
  title: string;
  duration: string; // Display duration e.g., "3:45"
  src: string; // In a real app, this would be the audio file URL
}

export interface SectionContent {
  id: string;
  title: string;
  body: string[]; // Paragraphs
  alignment: 'left' | 'center' | 'right';
}