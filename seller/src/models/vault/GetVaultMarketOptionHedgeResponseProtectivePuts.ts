import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionHedgeResponseProtectivePuts {
  positionId: string;
  symbol: string;
  bookKey: string;
  qtyMilli: number;
  strikeCents: number;
  expiryDay: string;
}

export function GetVaultMarketOptionHedgeResponseProtectivePutsFromJSON(json: any): GetVaultMarketOptionHedgeResponseProtectivePuts {
  return GetVaultMarketOptionHedgeResponseProtectivePutsFromJSONTyped(json, false);
}

export function GetVaultMarketOptionHedgeResponseProtectivePutsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionHedgeResponseProtectivePuts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'positionId': json['positionId'],
    'symbol': json['symbol'],
    'bookKey': json['bookKey'],
    'qtyMilli': json['qtyMilli'],
    'strikeCents': json['strikeCents'],
    'expiryDay': json['expiryDay'],
  };
}

export function GetVaultMarketOptionHedgeResponseProtectivePutsToJSON(value?: GetVaultMarketOptionHedgeResponseProtectivePuts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'positionId': value.positionId,
    'symbol': value.symbol,
    'bookKey': value.bookKey,
    'qtyMilli': value.qtyMilli,
    'strikeCents': value.strikeCents,
    'expiryDay': value.expiryDay,
  };
}

