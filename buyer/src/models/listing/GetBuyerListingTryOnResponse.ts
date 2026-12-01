import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingTryOnResponseData,
  GetBuyerListingTryOnResponseDataFromJSON,
  GetBuyerListingTryOnResponseDataFromJSONTyped,
  GetBuyerListingTryOnResponseDataToJSON,
} from './GetBuyerListingTryOnResponseData.ts';

export interface GetBuyerListingTryOnResponse {
  data: GetBuyerListingTryOnResponseData;
}

export function GetBuyerListingTryOnResponseFromJSON(json: any): GetBuyerListingTryOnResponse {
  return GetBuyerListingTryOnResponseFromJSONTyped(json, false);
}

export function GetBuyerListingTryOnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingTryOnResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerListingTryOnResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerListingTryOnResponseToJSON(value?: GetBuyerListingTryOnResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerListingTryOnResponseDataToJSON(value.data),
  };
}

