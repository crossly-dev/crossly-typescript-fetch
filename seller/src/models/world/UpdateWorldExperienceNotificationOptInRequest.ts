import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceNotificationOptInRequest {
  optedIn: boolean;
  source?: UpdateWorldExperienceNotificationOptInRequestSourceEnum;
  timeZone?: string | null;
}

export enum UpdateWorldExperienceNotificationOptInRequestSourceEnum {
  Settings = 'settings',
  Detail = 'detail',
  Event = 'event',
  Game = 'game'
}

export function UpdateWorldExperienceNotificationOptInRequestFromJSON(json: any): UpdateWorldExperienceNotificationOptInRequest {
  return UpdateWorldExperienceNotificationOptInRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceNotificationOptInRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceNotificationOptInRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'optedIn': json['optedIn'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'timeZone': !exists(json, 'timeZone') ? undefined : json['timeZone'],
  };
}

export function UpdateWorldExperienceNotificationOptInRequestToJSON(value?: UpdateWorldExperienceNotificationOptInRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'optedIn': value.optedIn,
    'source': value.source,
    'timeZone': value.timeZone,
  };
}

