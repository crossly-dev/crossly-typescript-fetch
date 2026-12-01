import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAiExtractReceiptResponseError,
  CreateAiExtractReceiptResponseErrorFromJSON,
  CreateAiExtractReceiptResponseErrorFromJSONTyped,
  CreateAiExtractReceiptResponseErrorToJSON,
} from './CreateAiExtractReceiptResponseError.ts';

export interface CreateAiExtractReceiptResponse {
  error: CreateAiExtractReceiptResponseError;
}

export function CreateAiExtractReceiptResponseFromJSON(json: any): CreateAiExtractReceiptResponse {
  return CreateAiExtractReceiptResponseFromJSONTyped(json, false);
}

export function CreateAiExtractReceiptResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiExtractReceiptResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'error': CreateAiExtractReceiptResponseErrorFromJSON(json['error']),
  };
}

export function CreateAiExtractReceiptResponseToJSON(value?: CreateAiExtractReceiptResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'error': CreateAiExtractReceiptResponseErrorToJSON(value.error),
  };
}

