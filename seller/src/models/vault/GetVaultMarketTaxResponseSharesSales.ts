import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketTaxResponseSharesSales {
  acquiredAt?: string | null;
  disposedAt: string;
  seriesId: string;
  code: string;
  how: GetVaultMarketTaxResponseSharesSalesHowEnum;
  shares: number;
  proceedsCents: number;
  basisCents?: number | null;
  gainCents?: number | null;
  term?: GetVaultMarketTaxResponseSharesSalesTermEnum;
}

export enum GetVaultMarketTaxResponseSharesSalesHowEnum {
  Buy = 'buy',
  Sell = 'sell',
  GiftIn = 'gift_in',
  GiftOut = 'gift_out',
  Subscribe = 'subscribe',
  Retained = 'retained',
  TodIn = 'tod_in',
  Exit = 'exit',
  TodOut = 'tod_out'
}/**
*/
export enum GetVaultMarketTaxResponseSharesSalesTermEnum {
  Short = 'short',
  Long = 'long'
}

export function GetVaultMarketTaxResponseSharesSalesFromJSON(json: any): GetVaultMarketTaxResponseSharesSales {
  return GetVaultMarketTaxResponseSharesSalesFromJSONTyped(json, false);
}

export function GetVaultMarketTaxResponseSharesSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketTaxResponseSharesSales {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'acquiredAt': !exists(json, 'acquiredAt') ? undefined : json['acquiredAt'],
    'disposedAt': json['disposedAt'],
    'seriesId': json['seriesId'],
    'code': json['code'],
    'how': json['how'],
    'shares': json['shares'],
    'proceedsCents': json['proceedsCents'],
    'basisCents': !exists(json, 'basisCents') ? undefined : json['basisCents'],
    'gainCents': !exists(json, 'gainCents') ? undefined : json['gainCents'],
    'term': !exists(json, 'term') ? undefined : json['term'],
  };
}

export function GetVaultMarketTaxResponseSharesSalesToJSON(value?: GetVaultMarketTaxResponseSharesSales | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'acquiredAt': value.acquiredAt,
    'disposedAt': value.disposedAt,
    'seriesId': value.seriesId,
    'code': value.code,
    'how': value.how,
    'shares': value.shares,
    'proceedsCents': value.proceedsCents,
    'basisCents': value.basisCents,
    'gainCents': value.gainCents,
    'term': value.term,
  };
}

