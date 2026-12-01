import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldKiteResponseDataMine {
  today: number;
  perDay: number;
  days: number;
}

export function GetWorldKiteResponseDataMineFromJSON(json: any): GetWorldKiteResponseDataMine {
  return GetWorldKiteResponseDataMineFromJSONTyped(json, false);
}

export function GetWorldKiteResponseDataMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldKiteResponseDataMine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'today': json['today'],
    'perDay': json['perDay'],
    'days': json['days'],
  };
}

export function GetWorldKiteResponseDataMineToJSON(value?: GetWorldKiteResponseDataMine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'today': value.today,
    'perDay': value.perDay,
    'days': value.days,
  };
}

