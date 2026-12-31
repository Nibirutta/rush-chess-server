import { PlayerRole, OngoingMatchData } from '@app/common';

export interface ConnectionData {
  match: OngoingMatchData | undefined;
  role: PlayerRole | undefined;
}
