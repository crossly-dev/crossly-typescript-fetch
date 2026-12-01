import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVideoRequestUploadUrlResponseData,
  CreateVideoRequestUploadUrlResponseDataFromJSON,
  CreateVideoRequestUploadUrlResponseDataFromJSONTyped,
  CreateVideoRequestUploadUrlResponseDataToJSON,
} from './CreateVideoRequestUploadUrlResponseData.ts';

export interface CreateVideoRequestUploadUrlResponse {
  data: CreateVideoRequestUploadUrlResponseData;
}

export function CreateVideoRequestUploadUrlResponseFromJSON(json: any): CreateVideoRequestUploadUrlResponse {
  return CreateVideoRequestUploadUrlResponseFromJSONTyped(json, false);
}

export function CreateVideoRequestUploadUrlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVideoRequestUploadUrlResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateVideoRequestUploadUrlResponseDataFromJSON(json['data']),
  };
}

export function CreateVideoRequestUploadUrlResponseToJSON(value?: CreateVideoRequestUploadUrlResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateVideoRequestUploadUrlResponseDataToJSON(value.data),
  };
}

