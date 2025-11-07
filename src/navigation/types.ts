export type PlayerDTO = { id: string; name: string };
export type ScoresMap = Record<string, number[]>;

export type RootStackParamList = {
  Loader: undefined;
  Onboarding: undefined;
  Main: undefined;
  StartGame: undefined;
  JokeJournal: undefined;
  Folder: { folderId: string };
  About: undefined;
  Settings: undefined;
  RandomCategory: {
    players: PlayerDTO[];
    currentIndex: number;
    rounds: number;
    round: number;
    totals: ScoresMap;
  };
  Rating: {
    players: PlayerDTO[];
    currentIndex: number;
    category: string;
    task: string;
    rounds: number;
    round: number;
    totals: ScoresMap;
  };
  Result: { players: PlayerDTO[]; totals: ScoresMap; rounds: number };
};
