import { exists, mapValues } from '../../runtime.ts';
export interface ListGameResultMineItem {
  id: string;
  game: ListGameResultMineItemGameEnum;
  /**
   * The round, hunt, table or break it was.
   */
  refId: string;
  score: number;
  won: boolean;
  prizeCents: number;
  detail: { [key: string]: any; };
  createdAt: string;
}

export enum ListGameResultMineItemGameEnum {
  PriceGuess = 'price_guess',
  PriceGuessSolo = 'price_guess_solo',
  Hunt = 'hunt',
  SpeedTrade = 'speed_trade',
  BreakHost = 'break_host',
  PackBreak = 'pack_break'
}

export function ListGameResultMineItemFromJSON(json: any): ListGameResultMineItem {
  return ListGameResultMineItemFromJSONTyped(json, false);
}

export function ListGameResultMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGameResultMineItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'game': json['game'],
    'refId': json['refId'],
    'score': json['score'],
    'won': json['won'],
    'prizeCents': json['prizeCents'],
    'detail': json['detail'],
    'createdAt': json['createdAt'],
  };
}

export function ListGameResultMineItemToJSON(value?: ListGameResultMineItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'game': value.game,
    'refId': value.refId,
    'score': value.score,
    'won': value.won,
    'prizeCents': value.prizeCents,
    'detail': value.detail,
    'createdAt': value.createdAt,
  };
}

