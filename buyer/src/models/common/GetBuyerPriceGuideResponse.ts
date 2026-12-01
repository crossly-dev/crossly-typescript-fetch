import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerPriceGuideResponseData,
  GetBuyerPriceGuideResponseDataFromJSON,
  GetBuyerPriceGuideResponseDataFromJSONTyped,
  GetBuyerPriceGuideResponseDataToJSON,
} from './GetBuyerPriceGuideResponseData.ts';

export interface GetBuyerPriceGuideResponse {
  data: GetBuyerPriceGuideResponseData;
}

export function GetBuyerPriceGuideResponseFromJSON(json: any): GetBuyerPriceGuideResponse {
  return GetBuyerPriceGuideResponseFromJSONTyped(json, false);
}

export function GetBuyerPriceGuideResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPriceGuideResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerPriceGuideResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerPriceGuideResponseToJSON(value?: GetBuyerPriceGuideResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerPriceGuideResponseDataToJSON(value.data),
  };
}

