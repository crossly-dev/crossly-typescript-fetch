import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiExtractReceiptRequest {
  imageBase64: string;
}

export function CreateAiExtractReceiptRequestFromJSON(json: any): CreateAiExtractReceiptRequest {
  return CreateAiExtractReceiptRequestFromJSONTyped(json, false);
}

export function CreateAiExtractReceiptRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiExtractReceiptRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'imageBase64': json['imageBase64'],
  };
}

export function CreateAiExtractReceiptRequestToJSON(value?: CreateAiExtractReceiptRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'imageBase64': value.imageBase64,
  };
}

