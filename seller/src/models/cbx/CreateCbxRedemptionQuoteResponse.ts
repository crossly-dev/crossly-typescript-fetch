import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxRedemptionQuoteResponseData,
  CreateCbxRedemptionQuoteResponseDataFromJSON,
  CreateCbxRedemptionQuoteResponseDataFromJSONTyped,
  CreateCbxRedemptionQuoteResponseDataToJSON,
} from './CreateCbxRedemptionQuoteResponseData.ts';

export interface CreateCbxRedemptionQuoteResponse {
  data: CreateCbxRedemptionQuoteResponseData;
}

export function CreateCbxRedemptionQuoteResponseFromJSON(json: any): CreateCbxRedemptionQuoteResponse {
  return CreateCbxRedemptionQuoteResponseFromJSONTyped(json, false);
}

export function CreateCbxRedemptionQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRedemptionQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxRedemptionQuoteResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxRedemptionQuoteResponseToJSON(value?: CreateCbxRedemptionQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxRedemptionQuoteResponseDataToJSON(value.data),
  };
}

