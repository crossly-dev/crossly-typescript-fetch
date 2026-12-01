import { exists, mapValues } from '../../runtime.ts';
export interface UpdateProfileDocumentRequest {
  document: { [key: string]: any; };
}

export function UpdateProfileDocumentRequestFromJSON(json: any): UpdateProfileDocumentRequest {
  return UpdateProfileDocumentRequestFromJSONTyped(json, false);
}

export function UpdateProfileDocumentRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProfileDocumentRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'document': json['document'],
  };
}

export function UpdateProfileDocumentRequestToJSON(value?: UpdateProfileDocumentRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'document': value.document,
  };
}

