import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketVariantBookResponseData,
  GetMarketVariantBookResponseDataFromJSON,
  GetMarketVariantBookResponseDataFromJSONTyped,
  GetMarketVariantBookResponseDataToJSON,
} from './GetMarketVariantBookResponseData.ts';

export interface GetMarketVariantBookResponse {
  data: GetMarketVariantBookResponseData;
}

export function GetMarketVariantBookResponseFromJSON(json: any): GetMarketVariantBookResponse {
  return GetMarketVariantBookResponseFromJSONTyped(json, false);
}

export function GetMarketVariantBookResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketVariantBookResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetMarketVariantBookResponseDataFromJSON(json['data']),
  };
}

export function GetMarketVariantBookResponseToJSON(value?: GetMarketVariantBookResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetMarketVariantBookResponseDataToJSON(value.data),
  };
}

