import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateProfileDocumentResponseData,
  UpdateProfileDocumentResponseDataFromJSON,
  UpdateProfileDocumentResponseDataFromJSONTyped,
  UpdateProfileDocumentResponseDataToJSON,
} from './UpdateProfileDocumentResponseData.ts';

export interface UpdateProfileDocumentResponse {
  data: UpdateProfileDocumentResponseData;
}

export function UpdateProfileDocumentResponseFromJSON(json: any): UpdateProfileDocumentResponse {
  return UpdateProfileDocumentResponseFromJSONTyped(json, false);
}

export function UpdateProfileDocumentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateProfileDocumentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': UpdateProfileDocumentResponseDataFromJSON(json['data']),
  };
}

export function UpdateProfileDocumentResponseToJSON(value?: UpdateProfileDocumentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': UpdateProfileDocumentResponseDataToJSON(value.data),
  };
}

