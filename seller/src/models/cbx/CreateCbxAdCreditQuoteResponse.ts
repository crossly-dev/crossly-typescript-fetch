import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxAdCreditQuoteResponseData,
  CreateCbxAdCreditQuoteResponseDataFromJSON,
  CreateCbxAdCreditQuoteResponseDataFromJSONTyped,
  CreateCbxAdCreditQuoteResponseDataToJSON,
} from './CreateCbxAdCreditQuoteResponseData.ts';

export interface CreateCbxAdCreditQuoteResponse {
  data: CreateCbxAdCreditQuoteResponseData;
}

export function CreateCbxAdCreditQuoteResponseFromJSON(json: any): CreateCbxAdCreditQuoteResponse {
  return CreateCbxAdCreditQuoteResponseFromJSONTyped(json, false);
}

export function CreateCbxAdCreditQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxAdCreditQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxAdCreditQuoteResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxAdCreditQuoteResponseToJSON(value?: CreateCbxAdCreditQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxAdCreditQuoteResponseDataToJSON(value.data),
  };
}

