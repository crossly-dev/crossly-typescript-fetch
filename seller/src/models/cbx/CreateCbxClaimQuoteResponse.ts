import { exists, mapValues } from '../../runtime.ts';
import {
  CreateCbxClaimQuoteResponseData,
  CreateCbxClaimQuoteResponseDataFromJSON,
  CreateCbxClaimQuoteResponseDataFromJSONTyped,
  CreateCbxClaimQuoteResponseDataToJSON,
} from './CreateCbxClaimQuoteResponseData.ts';

export interface CreateCbxClaimQuoteResponse {
  data: CreateCbxClaimQuoteResponseData;
}

export function CreateCbxClaimQuoteResponseFromJSON(json: any): CreateCbxClaimQuoteResponse {
  return CreateCbxClaimQuoteResponseFromJSONTyped(json, false);
}

export function CreateCbxClaimQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxClaimQuoteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateCbxClaimQuoteResponseDataFromJSON(json['data']),
  };
}

export function CreateCbxClaimQuoteResponseToJSON(value?: CreateCbxClaimQuoteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateCbxClaimQuoteResponseDataToJSON(value.data),
  };
}

