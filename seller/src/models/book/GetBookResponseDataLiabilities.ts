import { exists, mapValues } from '../../runtime.ts';
/**
 * What the seller's stores owe at the end of the period (store gift cards, 1739): unredeemed store gift cards plus
 * unspent gift-card store credit. A liability, never revenue. Optional: payloads built before it read as none.
 */
export interface GetBookResponseDataLiabilities {
  giftCardsOutstandingCents: number;
  giftCardsUnredeemedCents: number;
  giftCardsUnredeemedCount: number;
  giftCardCreditCents: number;
}

export function GetBookResponseDataLiabilitiesFromJSON(json: any): GetBookResponseDataLiabilities {
  return GetBookResponseDataLiabilitiesFromJSONTyped(json, false);
}

export function GetBookResponseDataLiabilitiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataLiabilities {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'giftCardsOutstandingCents': json['giftCardsOutstandingCents'],
    'giftCardsUnredeemedCents': json['giftCardsUnredeemedCents'],
    'giftCardsUnredeemedCount': json['giftCardsUnredeemedCount'],
    'giftCardCreditCents': json['giftCardCreditCents'],
  };
}

export function GetBookResponseDataLiabilitiesToJSON(value?: GetBookResponseDataLiabilities | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'giftCardsOutstandingCents': value.giftCardsOutstandingCents,
    'giftCardsUnredeemedCents': value.giftCardsUnredeemedCents,
    'giftCardsUnredeemedCount': value.giftCardsUnredeemedCount,
    'giftCardCreditCents': value.giftCardCreditCents,
  };
}

