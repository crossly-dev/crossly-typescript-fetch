import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePrintMailCredentialTestResponseData,
  CreatePrintMailCredentialTestResponseDataFromJSON,
  CreatePrintMailCredentialTestResponseDataFromJSONTyped,
  CreatePrintMailCredentialTestResponseDataToJSON,
} from './CreatePrintMailCredentialTestResponseData.ts';

export interface CreatePrintMailCredentialTestResponse {
  data: CreatePrintMailCredentialTestResponseData;
}

export function CreatePrintMailCredentialTestResponseFromJSON(json: any): CreatePrintMailCredentialTestResponse {
  return CreatePrintMailCredentialTestResponseFromJSONTyped(json, false);
}

export function CreatePrintMailCredentialTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailCredentialTestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreatePrintMailCredentialTestResponseDataFromJSON(json['data']),
  };
}

export function CreatePrintMailCredentialTestResponseToJSON(value?: CreatePrintMailCredentialTestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreatePrintMailCredentialTestResponseDataToJSON(value.data),
  };
}

