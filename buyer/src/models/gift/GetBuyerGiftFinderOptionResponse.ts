import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerGiftFinderOptionResponseData,
  GetBuyerGiftFinderOptionResponseDataFromJSON,
  GetBuyerGiftFinderOptionResponseDataFromJSONTyped,
  GetBuyerGiftFinderOptionResponseDataToJSON,
} from './GetBuyerGiftFinderOptionResponseData.ts';

export interface GetBuyerGiftFinderOptionResponse {
  data: GetBuyerGiftFinderOptionResponseData;
}

export function GetBuyerGiftFinderOptionResponseFromJSON(json: any): GetBuyerGiftFinderOptionResponse {
  return GetBuyerGiftFinderOptionResponseFromJSONTyped(json, false);
}

export function GetBuyerGiftFinderOptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerGiftFinderOptionResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerGiftFinderOptionResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerGiftFinderOptionResponseToJSON(value?: GetBuyerGiftFinderOptionResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerGiftFinderOptionResponseDataToJSON(value.data),
  };
}

