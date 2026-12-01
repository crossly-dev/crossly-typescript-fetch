import { exists, mapValues } from '../../runtime.ts';
import {
  CreatePrintMailCredentialTestByIdResponseData,
  CreatePrintMailCredentialTestByIdResponseDataFromJSON,
  CreatePrintMailCredentialTestByIdResponseDataFromJSONTyped,
  CreatePrintMailCredentialTestByIdResponseDataToJSON,
} from './CreatePrintMailCredentialTestByIdResponseData.ts';

export interface CreatePrintMailCredentialTestByIdResponse {
  data: CreatePrintMailCredentialTestByIdResponseData;
}

export function CreatePrintMailCredentialTestByIdResponseFromJSON(json: any): CreatePrintMailCredentialTestByIdResponse {
  return CreatePrintMailCredentialTestByIdResponseFromJSONTyped(json, false);
}

export function CreatePrintMailCredentialTestByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailCredentialTestByIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreatePrintMailCredentialTestByIdResponseDataFromJSON(json['data']),
  };
}

export function CreatePrintMailCredentialTestByIdResponseToJSON(value?: CreatePrintMailCredentialTestByIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreatePrintMailCredentialTestByIdResponseDataToJSON(value.data),
  };
}

