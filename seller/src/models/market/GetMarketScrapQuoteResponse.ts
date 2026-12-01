import { exists, mapValues } from '../../runtime.ts';
import {
  GetMarketScrapQuoteResponseData,
  GetMarketScrapQuoteResponseDataFromJSON,
  GetMarketScrapQuoteResponseDataFromJSONTyped,
  GetMarketScrapQuoteResponseDataToJSON,
} from './GetMarketScrapQuoteResponseData.ts';

export interface GetMarketScrapQuoteResponse {
  data: GetMarketScrapQuoteResponseData;
}

export function GetMarketScrapQuoteResponseFromJSON(json: any): GetMarketScrapQuoteResponse {
  return GetMarketScrapQuoteResponseFromJSONTyped(json, false);
}

export function GetMarketScrapQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketScrapQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetMarketScrapQuoteResponseDataFromJSON(json['data']),
  };
}

export function GetMarketScrapQuoteResponseToJSON(value?: GetMarketScrapQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetMarketScrapQuoteResponseDataToJSON(value.data),
  };
}

