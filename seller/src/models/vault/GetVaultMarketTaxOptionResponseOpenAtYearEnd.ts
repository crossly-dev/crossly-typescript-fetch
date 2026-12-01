import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxOptionResponseOpenAtYearEnd {
  symbol: string;
  position: GetVaultMarketTaxOptionResponseOpenAtYearEndPositionEnum;
  qtyMilli: number;
  openedAt: string;
  basisCents: number;
}

export enum GetVaultMarketTaxOptionResponseOpenAtYearEndPositionEnum {
  Short = 'short',
  Long = 'long'
}

export function GetVaultMarketTaxOptionResponseOpenAtYearEndFromJSON(json: any): GetVaultMarketTaxOptionResponseOpenAtYearEnd {
  return GetVaultMarketTaxOptionResponseOpenAtYearEndFromJSONTyped(json, false);
}

export function GetVaultMarketTaxOptionResponseOpenAtYearEndFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxOptionResponseOpenAtYearEnd {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'symbol': json['symbol'],
    'position': json['position'],
    'qtyMilli': json['qtyMilli'],
    'openedAt': json['openedAt'],
    'basisCents': json['basisCents'],
  };
}

export function GetVaultMarketTaxOptionResponseOpenAtYearEndToJSON(value?: GetVaultMarketTaxOptionResponseOpenAtYearEnd | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'symbol': value.symbol,
    'position': value.position,
    'qtyMilli': value.qtyMilli,
    'openedAt': value.openedAt,
    'basisCents': value.basisCents,
  };
}

