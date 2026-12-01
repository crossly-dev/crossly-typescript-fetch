import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxResponseSharesOpen {
  acquiredAt?: string | null;
  seriesId: string;
  code: string;
  shares: number;
  basisCents?: number | null;
  how: GetVaultMarketTaxResponseSharesOpenHowEnum;
}

export enum GetVaultMarketTaxResponseSharesOpenHowEnum {
  Buy = 'buy',
  Sell = 'sell',
  GiftIn = 'gift_in',
  GiftOut = 'gift_out',
  Subscribe = 'subscribe',
  Retained = 'retained',
  TodIn = 'tod_in',
  Exit = 'exit',
  TodOut = 'tod_out'
}

export function GetVaultMarketTaxResponseSharesOpenFromJSON(json: any): GetVaultMarketTaxResponseSharesOpen {
  return GetVaultMarketTaxResponseSharesOpenFromJSONTyped(json, false);
}

export function GetVaultMarketTaxResponseSharesOpenFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseSharesOpen {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'acquiredAt': !exists(json, 'acquiredAt') ? undefined : json['acquiredAt'],
    'seriesId': json['seriesId'],
    'code': json['code'],
    'shares': json['shares'],
    'basisCents': !exists(json, 'basisCents') ? undefined : json['basisCents'],
    'how': json['how'],
  };
}

export function GetVaultMarketTaxResponseSharesOpenToJSON(value?: GetVaultMarketTaxResponseSharesOpen | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'acquiredAt': value.acquiredAt,
    'seriesId': value.seriesId,
    'code': value.code,
    'shares': value.shares,
    'basisCents': value.basisCents,
    'how': value.how,
  };
}

