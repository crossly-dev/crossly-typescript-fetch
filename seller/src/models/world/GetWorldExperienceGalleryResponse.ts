import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceGalleryResponseData,
  GetWorldExperienceGalleryResponseDataFromJSON,
  GetWorldExperienceGalleryResponseDataFromJSONTyped,
  GetWorldExperienceGalleryResponseDataToJSON,
} from './GetWorldExperienceGalleryResponseData.ts';

export interface GetWorldExperienceGalleryResponse {
  data: GetWorldExperienceGalleryResponseData;
}

export function GetWorldExperienceGalleryResponseFromJSON(json: any): GetWorldExperienceGalleryResponse {
  return GetWorldExperienceGalleryResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceGalleryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceGalleryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorldExperienceGalleryResponseDataFromJSON(json['data']),
  };
}

export function GetWorldExperienceGalleryResponseToJSON(value?: GetWorldExperienceGalleryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorldExperienceGalleryResponseDataToJSON(value.data),
  };
}

