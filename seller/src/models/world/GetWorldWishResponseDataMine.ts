import { exists, mapValues } from '../../runtime.ts';
/**
 * Signed in only: whether you have made today's, how many days you have wished on, and when the next opens.
 */
export interface GetWorldWishResponseDataMine {
  madeToday: boolean;
  days: number;
  nextAt: string;
}

export function GetWorldWishResponseDataMineFromJSON(json: any): GetWorldWishResponseDataMine {
  return GetWorldWishResponseDataMineFromJSONTyped(json, false);
}

export function GetWorldWishResponseDataMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWishResponseDataMine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'madeToday': json['madeToday'],
    'days': json['days'],
    'nextAt': json['nextAt'],
  };
}

export function GetWorldWishResponseDataMineToJSON(value?: GetWorldWishResponseDataMine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'madeToday': value.madeToday,
    'days': value.days,
    'nextAt': value.nextAt,
  };
}

