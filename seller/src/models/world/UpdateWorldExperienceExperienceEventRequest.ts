import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceExperienceEventRequest {
  title?: string;
  description?: string;
  startsAt?: string;
  endsAt?: string;
  thumbnailUrl?: string | null;
  placeId?: string | null;
  liveEventId?: string | null;
}

export function UpdateWorldExperienceExperienceEventRequestFromJSON(json: any): UpdateWorldExperienceExperienceEventRequest {
  return UpdateWorldExperienceExperienceEventRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceExperienceEventRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceExperienceEventRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': !exists(json, 'title') ? undefined : json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'thumbnailUrl': !exists(json, 'thumbnailUrl') ? undefined : json['thumbnailUrl'],
    'placeId': !exists(json, 'placeId') ? undefined : json['placeId'],
    'liveEventId': !exists(json, 'liveEventId') ? undefined : json['liveEventId'],
  };
}

export function UpdateWorldExperienceExperienceEventRequestToJSON(value?: UpdateWorldExperienceExperienceEventRequest | null): any {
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

