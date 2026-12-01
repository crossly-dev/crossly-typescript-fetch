import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceNotificationOptInResponseData {
  experienceId: string;
  optedIn: boolean;
  source?: GetWorldExperienceNotificationOptInResponseDataSourceEnum;
  updatedAt?: string | null;
}

export enum GetWorldExperienceNotificationOptInResponseDataSourceEnum {
  Settings = 'settings',
  Detail = 'detail',
  Event = 'event',
  Game = 'game'
}

export function GetWorldExperienceNotificationOptInResponseDataFromJSON(json: any): GetWorldExperienceNotificationOptInResponseData {
  return GetWorldExperienceNotificationOptInResponseDataFromJSONTyped(json, false);
}

export function GetWorldExperienceNotificationOptInResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceNotificationOptInResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experienceId': json['experienceId'],
    'optedIn': json['optedIn'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function GetWorldExperienceNotificationOptInResponseDataToJSON(value?: GetWorldExperienceNotificationOptInResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experienceId': value.experienceId,
    'optedIn': value.optedIn,
    'source': value.source,
    'updatedAt': value.updatedAt,
  };
}

