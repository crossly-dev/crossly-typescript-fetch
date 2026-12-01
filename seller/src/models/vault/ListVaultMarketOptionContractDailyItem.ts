import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketOptionContractDailyItem {
  day: string;
  priceCents: number;
  method: string;
  iv?: number | null;
  underlyingCents?: number | null;
  openInterestMilli: number;
  volumeMilli: number;
  hash: string;
}

export function ListVaultMarketOptionContractDailyItemFromJSON(json: any): ListVaultMarketOptionContractDailyItem {
  return ListVaultMarketOptionContractDailyItemFromJSONTyped(json, false);
}

export function ListVaultMarketOptionContractDailyItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketOptionContractDailyItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'priceCents': json['priceCents'],
    'method': json['method'],
    'iv': !exists(json, 'iv') ? undefined : json['iv'],
    'underlyingCents': !exists(json, 'underlyingCents') ? undefined : json['underlyingCents'],
    'openInterestMilli': json['openInterestMilli'],
    'volumeMilli': json['volumeMilli'],
    'hash': json['hash'],
  };
}

export function ListVaultMarketOptionContractDailyItemToJSON(value?: ListVaultMarketOptionContractDailyItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'priceCents': value.priceCents,
    'method': value.method,
    'iv': value.iv,
    'underlyingCents': value.underlyingCents,
    'openInterestMilli': value.openInterestMilli,
    'volumeMilli': value.volumeMilli,
    'hash': value.hash,
  };
}

