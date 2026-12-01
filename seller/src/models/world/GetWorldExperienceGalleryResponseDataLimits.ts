import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceGalleryResponseDataLimits {
  /**
   * Shown (approved or pending) per game.
   */
  maxImages: number;
  maxVideos: number;
  /**
   * Waiting for review at once per game (a flood is refused, not queued).
   */
  maxPending: number;
  maxImageBytes: number;
  maxVideoBytes: number;
  maxCaption: number;
}

export function GetWorldExperienceGalleryResponseDataLimitsFromJSON(json: any): GetWorldExperienceGalleryResponseDataLimits {
  return GetWorldExperienceGalleryResponseDataLimitsFromJSONTyped(json, false);
}

export function GetWorldExperienceGalleryResponseDataLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceGalleryResponseDataLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxImages': json['maxImages'],
    'maxVideos': json['maxVideos'],
    'maxPending': json['maxPending'],
    'maxImageBytes': json['maxImageBytes'],
    'maxVideoBytes': json['maxVideoBytes'],
    'maxCaption': json['maxCaption'],
  };
}

export function GetWorldExperienceGalleryResponseDataLimitsToJSON(value?: GetWorldExperienceGalleryResponseDataLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maxImages': value.maxImages,
    'maxVideos': value.maxVideos,
    'maxPending': value.maxPending,
    'maxImageBytes': value.maxImageBytes,
    'maxVideoBytes': value.maxVideoBytes,
    'maxCaption': value.maxCaption,
  };
}

