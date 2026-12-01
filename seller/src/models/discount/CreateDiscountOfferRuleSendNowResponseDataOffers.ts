import { exists, mapValues } from '../../runtime.ts';
export interface CreateDiscountOfferRuleSendNowResponseDataOffers {
  listingId: string;
  offerId: string;
  watchers: number;
}

export function CreateDiscountOfferRuleSendNowResponseDataOffersFromJSON(json: any): CreateDiscountOfferRuleSendNowResponseDataOffers {
  return CreateDiscountOfferRuleSendNowResponseDataOffersFromJSONTyped(json, false);
}

export function CreateDiscountOfferRuleSendNowResponseDataOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountOfferRuleSendNowResponseDataOffers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'offerId': json['offerId'],
    'watchers': json['watchers'],
  };
}

export function CreateDiscountOfferRuleSendNowResponseDataOffersToJSON(value?: CreateDiscountOfferRuleSendNowResponseDataOffers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'offerId': value.offerId,
    'watchers': value.watchers,
  };
}

