import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceExperienceEventRequest {
  title: string;
  description?: string;
  startsAt?: string;
  endsAt?: string;
  thumbnailUrl?: string | null;
  placeId?: string | null;
  liveEventId?: string | null;
}

export function CreateWorldExperienceExperienceEventRequestFromJSON(json: any): CreateWorldExperienceExperienceEventRequest {
  return CreateWorldExperienceExperienceEventRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceExperienceEventRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceExperienceEventRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'thumbnailUrl': !exists(json, 'thumbnailUrl') ? undefined : json['thumbnailUrl'],
    'placeId': !exists(json, 'placeId') ? undefined : json['placeId'],
    'liveEventId': !exists(json, 'liveEventId') ? undefined : json['liveEventId'],
  };
}

export function CreateWorldExperienceExperienceEventRequestToJSON(value?: CreateWorldExperienceExperienceEventRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'description': value.description,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'thumbnailUrl': value.thumbnailUrl,
    'placeId': value.placeId,
    'liveEventId': value.liveEventId,
  };
}

