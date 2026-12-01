import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceGalleryTrailerUrlRequest {
  url: string;
}

export function UpdateWorldExperienceGalleryTrailerUrlRequestFromJSON(json: any): UpdateWorldExperienceGalleryTrailerUrlRequest {
  return UpdateWorldExperienceGalleryTrailerUrlRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceGalleryTrailerUrlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceGalleryTrailerUrlRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'url': json['url'],
  };
}

export function UpdateWorldExperienceGalleryTrailerUrlRequestToJSON(value?: UpdateWorldExperienceGalleryTrailerUrlRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'url': value.url,
  };
}

