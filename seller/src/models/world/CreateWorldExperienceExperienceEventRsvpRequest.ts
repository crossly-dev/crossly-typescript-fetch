import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceExperienceEventRsvpRequest {
  going: boolean;
  remind?: boolean;
  timeZone?: string | null;
}

export function CreateWorldExperienceExperienceEventRsvpRequestFromJSON(json: any): CreateWorldExperienceExperienceEventRsvpRequest {
  return CreateWorldExperienceExperienceEventRsvpRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceExperienceEventRsvpRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceExperienceEventRsvpRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'going': json['going'],
    'remind': !exists(json, 'remind') ? undefined : json['remind'],
    'timeZone': !exists(json, 'timeZone') ? undefined : json['timeZone'],
  };
}

export function CreateWorldExperienceExperienceEventRsvpRequestToJSON(value?: CreateWorldExperienceExperienceEventRsvpRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'going': value.going,
    'remind': value.remind,
    'timeZone': value.timeZone,
  };
}

