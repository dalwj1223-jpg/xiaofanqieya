export type PersonalityType = '笋失惨重' | '葱动消费' | '精打细蒜' | '菇注一掷' | '姜就一下';

export interface Option {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  personality: PersonalityType;
}

export interface Question {
  id: number;
  title: string;
  options: Option[];
}

export interface PersonalityDetail {
  id: PersonalityType;
  title: string;
  englishName: string;
  slogan: string;
  persona: string;
  behavior: string;
  innerOS: string;
  advice: string;
  vegName: string;
  vegSub: string;
  badgeTag: string;
  themeColor: string;
  accentColor: string;
}

export type ScreenState = 'home' | 'quiz' | 'loading' | 'result';
