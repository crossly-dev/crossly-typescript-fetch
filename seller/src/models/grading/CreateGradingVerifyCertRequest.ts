import { exists, mapValues } from '../../runtime.ts';
export interface CreateGradingVerifyCertRequest {
  graderSlug: string;
  certNumber: string;
}

export function CreateGradingVerifyCertRequestFromJSON(json: any): CreateGradingVerifyCertRequest {
  return CreateGradingVerifyCertRequestFromJSONTyped(json, false);
}

export function CreateGradingVerifyCertRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGradingVerifyCertRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graderSlug': json['graderSlug'],
    'certNumber': json['certNumber'],
  };
}

export function CreateGradingVerifyCertRequestToJSON(value?: CreateGradingVerifyCertRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graderSlug': value.graderSlug,
    'certNumber': value.certNumber,
  };
}

