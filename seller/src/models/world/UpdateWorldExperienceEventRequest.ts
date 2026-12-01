import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceEventRequest {
  name?: string;
  startsAt?: string;
  endsAt?: string;
  values?: { [key: string]: any; };
  topic?: string | null;
}

export function UpdateWorldExperienceEventRequestFromJSON(json: any): UpdateWorldExperienceEventRequest {
  return UpdateWorldExperienceEventRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceEventRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceEventRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': !exists(json, 'name') ? undefined : json['name'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'values': !exists(json, 'values') ? undefined : json['values'],
    'topic': !exists(json, 'topic') ? undefined : json['topic'],
  };
}

export function UpdateWorldExperienceEventRequestToJSON(value?: UpdateWorldExperienceEventRequest | null): any {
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

