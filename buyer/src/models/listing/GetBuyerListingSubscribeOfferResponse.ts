import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingSubscribeOfferResponseData,
  GetBuyerListingSubscribeOfferResponseDataFromJSON,
  GetBuyerListingSubscribeOfferResponseDataFromJSONTyped,
  GetBuyerListingSubscribeOfferResponseDataToJSON,
} from './GetBuyerListingSubscribeOfferResponseData.ts';

export interface GetBuyerListingSubscribeOfferResponse {
  data?: GetBuyerListingSubscribeOfferResponseData | null;
}

export function GetBuyerListingSubscribeOfferResponseFromJSON(json: any): GetBuyerListingSubscribeOfferResponse {
  return GetBuyerListingSubscribeOfferResponseFromJSONTyped(json, false);
}

export function GetBuyerListingSubscribeOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingSubscribeOfferResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': !exists(json, 'data') ? undefined : GetBuyerListingSubscribeOfferResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerListingSubscribeOfferResponseToJSON(value?: GetBuyerListingSubscribeOfferResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerListingSubscribeOfferResponseDataToJSON(value.data),
  };
}

