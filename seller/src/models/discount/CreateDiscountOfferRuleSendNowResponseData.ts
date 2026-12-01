import { exists, mapValues } from '../../runtime.ts';
import {
  CreateDiscountOfferRuleSendNowResponseDataOffers,
  CreateDiscountOfferRuleSendNowResponseDataOffersFromJSON,
  CreateDiscountOfferRuleSendNowResponseDataOffersFromJSONTyped,
  CreateDiscountOfferRuleSendNowResponseDataOffersToJSON,
} from './CreateDiscountOfferRuleSendNowResponseDataOffers.ts';
import {
  CreateDiscountOfferRuleSendNowResponseDataSkipped,
  CreateDiscountOfferRuleSendNowResponseDataSkippedFromJSON,
  CreateDiscountOfferRuleSendNowResponseDataSkippedFromJSONTyped,
  CreateDiscountOfferRuleSendNowResponseDataSkippedToJSON,
} from './CreateDiscountOfferRuleSendNowResponseDataSkipped.ts';

export interface CreateDiscountOfferRuleSendNowResponseData {
  sent: number;
  offers: Array<CreateDiscountOfferRuleSendNowResponseDataOffers>;
  skipped: Array<CreateDiscountOfferRuleSendNowResponseDataSkipped>;
}

export function CreateDiscountOfferRuleSendNowResponseDataFromJSON(json: any): CreateDiscountOfferRuleSendNowResponseData {
  return CreateDiscountOfferRuleSendNowResponseDataFromJSONTyped(json, false);
}

export function CreateDiscountOfferRuleSendNowResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountOfferRuleSendNowResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sent': json['sent'],
    'offers': ((json['offers'] as Array<any>).map(CreateDiscountOfferRuleSendNowResponseDataOffersFromJSON)),
    'skipped': ((json['skipped'] as Array<any>).map(CreateDiscountOfferRuleSendNowResponseDataSkippedFromJSON)),
  };
}

export function CreateDiscountOfferRuleSendNowResponseDataToJSON(value?: CreateDiscountOfferRuleSendNowResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sent': value.sent,
    'offers': ((value.offers as Array<any>).map(CreateDiscountOfferRuleSendNowResponseDataOffersToJSON)),
    'skipped': ((value.skipped as Array<any>).map(CreateDiscountOfferRuleSendNowResponseDataSkippedToJSON)),
  };
}

