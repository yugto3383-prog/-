export enum AvatarExpression {
  NEUTRAL = 'NEUTRAL',
  HAPPY = 'HAPPY',
  SURPRISED = 'SURPRISED',
  THINKING = 'THINKING',
  SAD = 'SAD'
}

export enum ColorTheme {
  AURORA = 'AURORA', // Cyan, Purple, Blue
  SUNSET = 'SUNSET', // Orange, Pink, Yellow
  FOREST = 'FOREST', // Emerald, Teal, Lime
  MIDNIGHT = 'MIDNIGHT' // Indigo, Violet, Slate
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface GeminiResponse {
  text: string;
  suggestedExpression?: AvatarExpression;
}
