import { exists, mapValues } from '../../runtime.ts';
/**
 * Signed in only: your catches today (of perDay) and ever (the pin comes at pinCount).
 */
export interface GetWorldFireflyResponseDataMine {
  today: number;
  total: number;
  perDay: number;
}

export function GetWorldFireflyResponseDataMineFromJSON(json: any): GetWorldFireflyResponseDataMine {
  return GetWorldFireflyResponseDataMineFromJSONTyped(json, false);
}

export function GetWorldFireflyResponseDataMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFireflyResponseDataMine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'today': json['today'],
    'total': json['total'],
    'perDay': json['perDay'],
  };
}

export function GetWorldFireflyResponseDataMineToJSON(value?: GetWorldFireflyResponseDataMine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'today': value.today,
    'total': value.total,
    'perDay': value.perDay,
  };
}

