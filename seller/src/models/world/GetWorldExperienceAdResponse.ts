import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldExperienceAdResponseAds,
  GetWorldExperienceAdResponseAdsFromJSON,
  GetWorldExperienceAdResponseAdsFromJSONTyped,
  GetWorldExperienceAdResponseAdsToJSON,
} from './GetWorldExperienceAdResponseAds.ts';

export interface GetWorldExperienceAdResponse {
  ads: GetWorldExperienceAdResponseAds;
}

export function GetWorldExperienceAdResponseFromJSON(json: any): GetWorldExperienceAdResponse {
  return GetWorldExperienceAdResponseFromJSONTyped(json, false);
}

export function GetWorldExperienceAdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ads': GetWorldExperienceAdResponseAdsFromJSON(json['ads']),
  };
}

export function GetWorldExperienceAdResponseToJSON(value?: GetWorldExperienceAdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ads': GetWorldExperienceAdResponseAdsToJSON(value.ads),
  };
}

