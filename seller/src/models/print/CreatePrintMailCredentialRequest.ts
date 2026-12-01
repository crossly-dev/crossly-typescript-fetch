import { exists, mapValues } from '../../runtime.ts';
export interface CreatePrintMailCredentialRequest {
  provider: CreatePrintMailCredentialRequestProviderEnum;
  apiKey: string;
  label?: string;
  returnAddress?: { [key: string]: any; } | null;
  piecePriceCents?: { [key: string]: any; };
}

export enum CreatePrintMailCredentialRequestProviderEnum {
  Lob = 'lob',
  Postgrid = 'postgrid'
}

export function CreatePrintMailCredentialRequestFromJSON(json: any): CreatePrintMailCredentialRequest {
  return CreatePrintMailCredentialRequestFromJSONTyped(json, false);
}

export function CreatePrintMailCredentialRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailCredentialRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'provider': json['provider'],
    'apiKey': json['apiKey'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'returnAddress': !exists(json, 'returnAddress') ? undefined : json['returnAddress'],
    'piecePriceCents': !exists(json, 'piecePriceCents') ? undefined : json['piecePriceCents'],
  };
}

export function CreatePrintMailCredentialRequestToJSON(value?: CreatePrintMailCredentialRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'provider': value.provider,
    'apiKey': value.apiKey,
    'label': value.label,
    'returnAddress': value.returnAddress,
    'piecePriceCents': value.piecePriceCents,
  };
}

