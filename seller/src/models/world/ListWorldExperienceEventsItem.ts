import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceEventsItem {
  id: string;
  name: string;
  startsAt: string;
  endsAt: string;
  values: { [key: string]: any; };
  topic?: string | null;
  status: ListWorldExperienceEventsItemStatusEnum;
}

export enum ListWorldExperienceEventsItemStatusEnum {
  Live = 'live',
  Cancelled = 'cancelled',
  Scheduled = 'scheduled',
  Ended = 'ended'
}

export function ListWorldExperienceEventsItemFromJSON(json: any): ListWorldExperienceEventsItem {
  return ListWorldExperienceEventsItemFromJSONTyped(json, false);
}

export function ListWorldExperienceEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceEventsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'values': json['values'],
    'topic': !exists(json, 'topic') ? undefined : json['topic'],
    'status': json['status'],
  };
}

export function ListWorldExperienceEventsItemToJSON(value?: ListWorldExperienceEventsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'values': value.values,
    'topic': value.topic,
    'status': value.status,
  };
}

