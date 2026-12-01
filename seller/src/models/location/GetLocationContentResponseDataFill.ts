import { exists, mapValues } from '../../runtime.ts';
export interface GetLocationContentResponseDataFill {
  used: number;
  capacity: number;
  /**
   * used / capacity, 0..∞ (over 1 when overfilled).
   */
  ratio: number;
  /**
   * For a bar: 0..100.
   */
  percent: number;
  state: GetLocationContentResponseDataFillStateEnum;
  free: number;
}

export enum GetLocationContentResponseDataFillStateEnum {
  Full = 'full',
  Ok = 'ok',
  Over = 'over',
  Near = 'near'
}

export function GetLocationContentResponseDataFillFromJSON(json: any): GetLocationContentResponseDataFill {
  return GetLocationContentResponseDataFillFromJSONTyped(json, false);
}

export function GetLocationContentResponseDataFillFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLocationContentResponseDataFill {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'used': json['used'],
    'capacity': json['capacity'],
    'ratio': json['ratio'],
    'percent': json['percent'],
    'state': json['state'],
    'free': json['free'],
  };
}

export function GetLocationContentResponseDataFillToJSON(value?: GetLocationContentResponseDataFill | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'used': value.used,
    'capacity': value.capacity,
    'ratio': value.ratio,
    'percent': value.percent,
    'state': value.state,
    'free': value.free,
  };
}

