import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketProductRelatedResponseData,
  GetMarketProductRelatedResponseDataFromJSON,
  GetMarketProductRelatedResponseDataFromJSONTyped,
  GetMarketProductRelatedResponseDataToJSON,
} from './GetMarketProductRelatedResponseData.ts';

export interface GetMarketProductRelatedResponse {
  data: GetMarketProductRelatedResponseData;
}

export function GetMarketProductRelatedResponseFromJSON(json: any): GetMarketProductRelatedResponse {
  return GetMarketProductRelatedResponseFromJSONTyped(json, false);
}

export function GetMarketProductRelatedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductRelatedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetMarketProductRelatedResponseDataFromJSON(json['data']),
  };
}

export function GetMarketProductRelatedResponseToJSON(value?: GetMarketProductRelatedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetMarketProductRelatedResponseDataToJSON(value.data),
  };
}

