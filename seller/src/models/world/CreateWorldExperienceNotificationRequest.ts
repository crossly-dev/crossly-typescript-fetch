import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceNotificationRequest {
  templateKey: string;
  sub?: string;
  subs?: Array<string>;
  vars?: { [key: string]: any; };
}

export function CreateWorldExperienceNotificationRequestFromJSON(json: any): CreateWorldExperienceNotificationRequest {
  return CreateWorldExperienceNotificationRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceNotificationRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceNotificationRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'templateKey': json['templateKey'],
    'sub': !exists(json, 'sub') ? undefined : json['sub'],
    'subs': !exists(json, 'subs') ? undefined : json['subs'],
    'vars': !exists(json, 'vars') ? undefined : json['vars'],
  };
}

export function CreateWorldExperienceNotificationRequestToJSON(value?: CreateWorldExperienceNotificationRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'templateKey': value.templateKey,
    'sub': value.sub,
    'subs': value.subs,
    'vars': value.vars,
  };
}

