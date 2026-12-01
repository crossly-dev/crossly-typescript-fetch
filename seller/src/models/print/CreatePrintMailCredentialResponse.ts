import { exists, mapValues } from '../../runtime.ts';
import {
  ListPrintMailCredentialsItem,
  ListPrintMailCredentialsItemFromJSON,
  ListPrintMailCredentialsItemFromJSONTyped,
  ListPrintMailCredentialsItemToJSON,
} from './ListPrintMailCredentialsItem.ts';

export interface CreatePrintMailCredentialResponse {
  data: ListPrintMailCredentialsItem;
}

export function CreatePrintMailCredentialResponseFromJSON(json: any): CreatePrintMailCredentialResponse {
  return CreatePrintMailCredentialResponseFromJSONTyped(json, false);
}

export function CreatePrintMailCredentialResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailCredentialResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListPrintMailCredentialsItemFromJSON(json['data']),
  };
}

export function CreatePrintMailCredentialResponseToJSON(value?: CreatePrintMailCredentialResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListPrintMailCredentialsItemToJSON(value.data),
  };
}

