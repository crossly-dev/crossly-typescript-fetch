import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorldExperienceGalleryUploadUrlResponseData,
  CreateWorldExperienceGalleryUploadUrlResponseDataFromJSON,
  CreateWorldExperienceGalleryUploadUrlResponseDataFromJSONTyped,
  CreateWorldExperienceGalleryUploadUrlResponseDataToJSON,
} from './CreateWorldExperienceGalleryUploadUrlResponseData.ts';

export interface CreateWorldExperienceGalleryUploadUrlResponse {
  data: CreateWorldExperienceGalleryUploadUrlResponseData;
}

export function CreateWorldExperienceGalleryUploadUrlResponseFromJSON(json: any): CreateWorldExperienceGalleryUploadUrlResponse {
  return CreateWorldExperienceGalleryUploadUrlResponseFromJSONTyped(json, false);
}

export function CreateWorldExperienceGalleryUploadUrlResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceGalleryUploadUrlResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorldExperienceGalleryUploadUrlResponseDataFromJSON(json['data']),
  };
}

export function CreateWorldExperienceGalleryUploadUrlResponseToJSON(value?: CreateWorldExperienceGalleryUploadUrlResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorldExperienceGalleryUploadUrlResponseDataToJSON(value.data),
  };
}

