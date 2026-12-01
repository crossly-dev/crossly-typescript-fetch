import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingFitResponseData,
  GetBuyerListingFitResponseDataFromJSON,
  GetBuyerListingFitResponseDataFromJSONTyped,
  GetBuyerListingFitResponseDataToJSON,
} from './GetBuyerListingFitResponseData.ts';

export interface GetBuyerListingFitResponse {
  data: GetBuyerListingFitResponseData;
}

export function GetBuyerListingFitResponseFromJSON(json: any): GetBuyerListingFitResponse {
  return GetBuyerListingFitResponseFromJSONTyped(json, false);
}

export function GetBuyerListingFitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingFitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerListingFitResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerListingFitResponseToJSON(value?: GetBuyerListingFitResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerListingFitResponseDataToJSON(value.data),
  };
}

