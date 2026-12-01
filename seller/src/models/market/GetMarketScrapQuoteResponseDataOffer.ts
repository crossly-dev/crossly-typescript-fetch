import { exists, mapValues } from '../../runtime.ts';
export interface GetMarketScrapQuoteResponseDataOffer {
  offerBps: number;
  buyer: string;
  grossCents: number;
  feeCents: number;
  payoutCents: number;
}

export function GetMarketScrapQuoteResponseDataOfferFromJSON(json: any): GetMarketScrapQuoteResponseDataOffer {
  return GetMarketScrapQuoteResponseDataOfferFromJSONTyped(json, false);
}

export function GetMarketScrapQuoteResponseDataOfferFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketScrapQuoteResponseDataOffer {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'offerBps': json['offerBps'],
    'buyer': json['buyer'],
    'grossCents': json['grossCents'],
    'feeCents': json['feeCents'],
    'payoutCents': json['payoutCents'],
  };
}

export function GetMarketScrapQuoteResponseDataOfferToJSON(value?: GetMarketScrapQuoteResponseDataOffer | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'offerBps': value.offerBps,
    'buyer': value.buyer,
    'grossCents': value.grossCents,
    'feeCents': value.feeCents,
    'payoutCents': value.payoutCents,
  };
}

