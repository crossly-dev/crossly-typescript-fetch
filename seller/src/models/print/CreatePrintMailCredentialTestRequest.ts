import { exists, mapValues } from '../../runtime.ts';
export interface CreatePrintMailCredentialTestRequest {
  provider: CreatePrintMailCredentialTestRequestProviderEnum;
  apiKey: string;
}

export enum CreatePrintMailCredentialTestRequestProviderEnum {
  Lob = 'lob',
  Postgrid = 'postgrid'
}

export function CreatePrintMailCredentialTestRequestFromJSON(json: any): CreatePrintMailCredentialTestRequest {
  return CreatePrintMailCredentialTestRequestFromJSONTyped(json, false);
}

export function CreatePrintMailCredentialTestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailCredentialTestRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'provider': json['provider'],
    'apiKey': json['apiKey'],
  };
}

export function CreatePrintMailCredentialTestRequestToJSON(value?: CreatePrintMailCredentialTestRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'provider': value.provider,
    'apiKey': value.apiKey,
  };
}

