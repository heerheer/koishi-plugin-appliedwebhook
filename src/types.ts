export type JobFinishPayload = {
  playerId: string;       // UUID → string
  itemId: string;         // String → string
  amount: number;         // long → number
  durationMs: number;     // long → number
  isOnline: boolean;      // boolean → boolean
  playerName: string;     // String → string
};
