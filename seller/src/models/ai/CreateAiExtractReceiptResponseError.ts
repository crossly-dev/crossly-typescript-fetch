import { exists, mapValues } from '../../runtime.ts';
export interface CreateAiExtractReceiptResponseError {
  code: string;
  message?: string | null;
}

export function CreateAiExtractReceiptResponseErrorFromJSON(json: any): CreateAiExtractReceiptResponseError {
  return CreateAiExtractReceiptResponseErrorFromJSONTyped(json, false);
}

export function CreateAiExtractReceiptResponseErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiExtractReceiptResponseError {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function CreateAiExtractReceiptResponseErrorToJSON(value?: CreateAiExtractReceiptResponseError | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'message': value.message,
  };
}

