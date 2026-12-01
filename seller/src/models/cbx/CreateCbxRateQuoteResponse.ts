import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxRateQuoteResponseData,
  CreateCbxRateQuoteResponseDataFromJSON,
  CreateCbxRateQuoteResponseDataFromJSONTyped,
  CreateCbxRateQuoteResponseDataToJSON,
} from './CreateCbxRateQuoteResponseData.ts';

export interface CreateCbxRateQuoteResponse {
  data: CreateCbxRateQuoteResponseData;
}

export function CreateCbxRateQuoteResponseFromJSON(json: any): CreateCbxRateQuoteResponse {
  return CreateCbxRateQuoteResponseFromJSONTyped(json, false);
}

export function CreateCbxRateQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxRateQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxRateQuoteResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxRateQuoteResponseToJSON(value?: CreateCbxRateQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxRateQuoteResponseDataToJSON(value.data),
  };
}

