import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceShopResponseData {
  experienceId: string;
  username: string;
  displayName?: string | null;
  href: string;
  listings: number;
}

export function GetWorldExperienceShopResponseDataFromJSON(json: any): GetWorldExperienceShopResponseData {
  return GetWorldExperienceShopResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceShopResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceShopResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experienceId': json['experienceId'],
    'username': json['username'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'href': json['href'],
    'listings': json['listings'],
  };
}

export function GetWorldExperienceShopResponseDataToJSON(value?: GetWorldExperienceShopResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experienceId': value.experienceId,
    'username': value.username,
    'displayName': value.displayName,
    'href': value.href,
    'listings': value.listings,
  };
}

