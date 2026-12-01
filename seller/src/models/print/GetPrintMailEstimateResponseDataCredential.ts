import { exists, mapValues } from '../../runtime.ts';
export interface GetPrintMailEstimateResponseDataCredential {
  id: string;
  mode: string;
  label: string;
  provider: string;
  providerLabel: string;
}

export function GetPrintMailEstimateResponseDataCredentialFromJSON(json: any): GetPrintMailEstimateResponseDataCredential {
  return GetPrintMailEstimateResponseDataCredentialFromJSONTyped(json, false);
}

export function GetPrintMailEstimateResponseDataCredentialFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPrintMailEstimateResponseDataCredential {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'mode': json['mode'],
    'label': json['label'],
    'provider': json['provider'],
    'providerLabel': json['providerLabel'],
  };
}

export function GetPrintMailEstimateResponseDataCredentialToJSON(value?: GetPrintMailEstimateResponseDataCredential | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'mode': value.mode,
    'label': value.label,
    'provider': value.provider,
    'providerLabel': value.providerLabel,
  };
}

