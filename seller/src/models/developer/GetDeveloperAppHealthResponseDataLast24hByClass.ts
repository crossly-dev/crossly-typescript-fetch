import { exists, mapValues } from '../../runtime.ts';
export interface GetDeveloperAppHealthResponseDataLast24hByClass {
  _2xx: number;
  _3xx: number;
  _5xx: number;
  _4xx: number;
}

export function GetDeveloperAppHealthResponseDataLast24hByClassFromJSON(json: any): GetDeveloperAppHealthResponseDataLast24hByClass {
  return GetDeveloperAppHealthResponseDataLast24hByClassFromJSONTyped(json, false);
}

export function GetDeveloperAppHealthResponseDataLast24hByClassFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponseDataLast24hByClass {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '_2xx': json['2xx'],
    '_3xx': json['3xx'],
    '_5xx': json['5xx'],
    '_4xx': json['4xx'],
  };
}

export function GetDeveloperAppHealthResponseDataLast24hByClassToJSON(value?: GetDeveloperAppHealthResponseDataLast24hByClass | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    '2xx': value._2xx,
    '3xx': value._3xx,
    '5xx': value._5xx,
    '4xx': value._4xx,
  };
}

