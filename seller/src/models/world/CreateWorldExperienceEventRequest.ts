import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceEventRequest {
  name: string;
  startsAt: string;
  endsAt: string;
  values?: { [key: string]: any; };
  topic?: string | null;
}

export function CreateWorldExperienceEventRequestFromJSON(json: any): CreateWorldExperienceEventRequest {
  return CreateWorldExperienceEventRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceEventRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceEventRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'values': !exists(json, 'values') ? undefined : json['values'],
    'topic': !exists(json, 'topic') ? undefined : json['topic'],
  };
}

export function CreateWorldExperienceEventRequestToJSON(value?: CreateWorldExperienceEventRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'values': value.values,
    'topic': value.topic,
  };
}

