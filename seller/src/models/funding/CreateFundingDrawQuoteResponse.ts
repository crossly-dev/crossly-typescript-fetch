import { exists, mapValues } from '../../runtime.ts';
import {
  CreateFundingDrawQuoteResponseData,
  CreateFundingDrawQuoteResponseDataFromJSON,
  CreateFundingDrawQuoteResponseDataFromJSONTyped,
  CreateFundingDrawQuoteResponseDataToJSON,
} from './CreateFundingDrawQuoteResponseData.ts';

export interface CreateFundingDrawQuoteResponse {
  data: CreateFundingDrawQuoteResponseData;
}

export function CreateFundingDrawQuoteResponseFromJSON(json: any): CreateFundingDrawQuoteResponse {
  return CreateFundingDrawQuoteResponseFromJSONTyped(json, false);
}

export function CreateFundingDrawQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFundingDrawQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateFundingDrawQuoteResponseDataFromJSON(json['data']),
  };
}

export function CreateFundingDrawQuoteResponseToJSON(value?: CreateFundingDrawQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateFundingDrawQuoteResponseDataToJSON(value.data),
  };
}

