import { exists, mapValues } from '../../runtime.ts';
export interface ListDropMineItemStats {
  entries: number;
  won: number;
  claimed: number;
  waitlist: number;
  expired: number;
}

export function ListDropMineItemStatsFromJSON(json: any): ListDropMineItemStats {
  return ListDropMineItemStatsFromJSONTyped(json, false);
}

export function ListDropMineItemStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDropMineItemStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entries': json['entries'],
    'won': json['won'],
    'claimed': json['claimed'],
    'waitlist': json['waitlist'],
    'expired': json['expired'],
  };
}

export function ListDropMineItemStatsToJSON(value?: ListDropMineItemStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entries': value.entries,
    'won': value.won,
    'claimed': value.claimed,
    'waitlist': value.waitlist,
    'expired': value.expired,
  };
}

