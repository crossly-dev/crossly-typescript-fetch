import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceGalleryRequest {
  caption?: string;
}

export function UpdateWorldExperienceGalleryRequestFromJSON(json: any): UpdateWorldExperienceGalleryRequest {
  return UpdateWorldExperienceGalleryRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceGalleryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceGalleryRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'caption': !exists(json, 'caption') ? undefined : json['caption'],
  };
}

export function UpdateWorldExperienceGalleryRequestToJSON(value?: UpdateWorldExperienceGalleryRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'caption': value.caption,
  };
}

