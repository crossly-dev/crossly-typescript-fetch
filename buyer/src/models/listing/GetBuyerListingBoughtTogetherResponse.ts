import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingBoughtTogetherResponseData,
  GetBuyerListingBoughtTogetherResponseDataFromJSON,
  GetBuyerListingBoughtTogetherResponseDataFromJSONTyped,
  GetBuyerListingBoughtTogetherResponseDataToJSON,
} from './GetBuyerListingBoughtTogetherResponseData.ts';

export interface GetBuyerListingBoughtTogetherResponse {
  data: GetBuyerListingBoughtTogetherResponseData;
}

export function GetBuyerListingBoughtTogetherResponseFromJSON(json: any): GetBuyerListingBoughtTogetherResponse {
  return GetBuyerListingBoughtTogetherResponseFromJSONTyped(json, false);
}

export function GetBuyerListingBoughtTogetherResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingBoughtTogetherResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerListingBoughtTogetherResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerListingBoughtTogetherResponseToJSON(value?: GetBuyerListingBoughtTogetherResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerListingBoughtTogetherResponseDataToJSON(value.data),
  };
}

