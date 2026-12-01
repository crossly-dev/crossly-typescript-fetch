import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHealthResponseHedgesProtectivePuts {
  kind: GetVaultMarketHealthResponseHedgesProtectivePutsKindEnum;
  bookKey: string;
  symbol: string;
  qtyMilli: number;
  strikeCents: number;
  expiryDay: string;
}

export enum GetVaultMarketHealthResponseHedgesProtectivePutsKindEnum {
  ProtectivePut = 'protective_put',
  CoveredCall = 'covered_call'
}

export function GetVaultMarketHealthResponseHedgesProtectivePutsFromJSON(json: any): GetVaultMarketHealthResponseHedgesProtectivePuts {
  return GetVaultMarketHealthResponseHedgesProtectivePutsFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseHedgesProtectivePutsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseHedgesProtectivePuts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'bookKey': json['bookKey'],
    'symbol': json['symbol'],
    'qtyMilli': json['qtyMilli'],
    'strikeCents': json['strikeCents'],
    'expiryDay': json['expiryDay'],
  };
}

export function GetVaultMarketHealthResponseHedgesProtectivePutsToJSON(value?: GetVaultMarketHealthResponseHedgesProtectivePuts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'bookKey': value.bookKey,
    'symbol': value.symbol,
    'qtyMilli': value.qtyMilli,
    'strikeCents': value.strikeCents,
    'expiryDay': value.expiryDay,
  };
}

