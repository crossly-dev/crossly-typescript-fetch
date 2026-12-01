import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketProCandlesItem {
  t: number;
  o: number;
  h: number;
  l: number;
  c: number;
  v: number;
}

export function ListVaultMarketProCandlesItemFromJSON(json: any): ListVaultMarketProCandlesItem {
  return ListVaultMarketProCandlesItemFromJSONTyped(json, false);
}

export function ListVaultMarketProCandlesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketProCandlesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    't': json['t'],
    'o': json['o'],
    'h': json['h'],
    'l': json['l'],
    'c': json['c'],
    'v': json['v'],
  };
}

export function ListVaultMarketProCandlesItemToJSON(value?: ListVaultMarketProCandlesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    't': value.t,
    'o': value.o,
    'h': value.h,
    'l': value.l,
    'c': value.c,
    'v': value.v,
  };
}

