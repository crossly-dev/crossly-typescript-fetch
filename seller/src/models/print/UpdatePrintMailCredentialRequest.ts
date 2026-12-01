import { exists, mapValues } from '../../runtime.ts';
export interface UpdatePrintMailCredentialRequest {
  label?: string;
  returnAddress?: { [key: string]: any; } | null;
  piecePriceCents?: { [key: string]: any; };
}

export function UpdatePrintMailCredentialRequestFromJSON(json: any): UpdatePrintMailCredentialRequest {
  return UpdatePrintMailCredentialRequestFromJSONTyped(json, false);
}

export function UpdatePrintMailCredentialRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePrintMailCredentialRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': !exists(json, 'label') ? undefined : json['label'],
    'returnAddress': !exists(json, 'returnAddress') ? undefined : json['returnAddress'],
    'piecePriceCents': !exists(json, 'piecePriceCents') ? undefined : json['piecePriceCents'],
  };
}

export function UpdatePrintMailCredentialRequestToJSON(value?: UpdatePrintMailCredentialRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'returnAddress': value.returnAddress,
    'piecePriceCents': value.piecePriceCents,
  };
}

