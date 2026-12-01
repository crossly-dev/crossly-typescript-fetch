import { exists, mapValues } from '../../runtime.ts';
export interface CreateProfileMilestoneCelebrateRequest {
  percentOff?: number;
  hours?: number;
  bannerText?: string;
}

export function CreateProfileMilestoneCelebrateRequestFromJSON(json: any): CreateProfileMilestoneCelebrateRequest {
  return CreateProfileMilestoneCelebrateRequestFromJSONTyped(json, false);
}

export function CreateProfileMilestoneCelebrateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfileMilestoneCelebrateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'percentOff': !exists(json, 'percentOff') ? undefined : json['percentOff'],
    'hours': !exists(json, 'hours') ? undefined : json['hours'],
    'bannerText': !exists(json, 'bannerText') ? undefined : json['bannerText'],
  };
}

export function CreateProfileMilestoneCelebrateRequestToJSON(value?: CreateProfileMilestoneCelebrateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'percentOff': value.percentOff,
    'hours': value.hours,
    'bannerText': value.bannerText,
  };
}

