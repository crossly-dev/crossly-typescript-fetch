import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerCatalogListingPriceResponseDataPriceCheck {
  verdict: GetBuyerCatalogListingPriceResponseDataPriceCheckVerdictEnum;
  medianCents: number;
  lowCents: number;
  highCents: number;
  sales: number;
  days: number;
  lastSoldAt: string;
}

export enum GetBuyerCatalogListingPriceResponseDataPriceCheckVerdictEnum {
  Good = 'good',
  Fair = 'fair',
  High = 'high',
  Great = 'great'
}

export function GetBuyerCatalogListingPriceResponseDataPriceCheckFromJSON(json: any): GetBuyerCatalogListingPriceResponseDataPriceCheck {
  return GetBuyerCatalogListingPriceResponseDataPriceCheckFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingPriceResponseDataPriceCheckFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingPriceResponseDataPriceCheck {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verdict': json['verdict'],
    'medianCents': json['medianCents'],
    'lowCents': json['lowCents'],
    'highCents': json['highCents'],
    'sales': json['sales'],
    'days': json['days'],
    'lastSoldAt': json['lastSoldAt'],
  };
}

export function GetBuyerCatalogListingPriceResponseDataPriceCheckToJSON(value?: GetBuyerCatalogListingPriceResponseDataPriceCheck | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verdict': value.verdict,
    'medianCents': value.medianCents,
    'lowCents': value.lowCents,
    'highCents': value.highCents,
    'sales': value.sales,
    'days': value.days,
    'lastSoldAt': value.lastSoldAt,
  };
}

