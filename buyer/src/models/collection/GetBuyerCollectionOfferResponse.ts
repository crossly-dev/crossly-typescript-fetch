import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerCollectionOfferResponseData,
  GetBuyerCollectionOfferResponseDataFromJSON,
  GetBuyerCollectionOfferResponseDataFromJSONTyped,
  GetBuyerCollectionOfferResponseDataToJSON,
} from './GetBuyerCollectionOfferResponseData.ts';

export interface GetBuyerCollectionOfferResponse {
  data: GetBuyerCollectionOfferResponseData;
}

export function GetBuyerCollectionOfferResponseFromJSON(json: any): GetBuyerCollectionOfferResponse {
  return GetBuyerCollectionOfferResponseFromJSONTyped(json, false);
}

export function GetBuyerCollectionOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCollectionOfferResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerCollectionOfferResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerCollectionOfferResponseToJSON(value?: GetBuyerCollectionOfferResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerCollectionOfferResponseDataToJSON(value.data),
  };
}

