import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketProductResponseData,
  GetMarketProductResponseDataFromJSON,
  GetMarketProductResponseDataFromJSONTyped,
  GetMarketProductResponseDataToJSON,
} from './GetMarketProductResponseData.ts';

export interface GetMarketProductResponse {
  data: GetMarketProductResponseData;
}

export function GetMarketProductResponseFromJSON(json: any): GetMarketProductResponse {
  return GetMarketProductResponseFromJSONTyped(json, false);
}

export function GetMarketProductResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetMarketProductResponseDataFromJSON(json['data']),
  };
}

export function GetMarketProductResponseToJSON(value?: GetMarketProductResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetMarketProductResponseDataToJSON(value.data),
  };
}

