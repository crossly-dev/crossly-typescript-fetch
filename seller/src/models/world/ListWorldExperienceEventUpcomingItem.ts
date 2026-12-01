import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldExperienceEventUpcomingItem {
  id: string;
  experienceId: string;
  placeId?: string | null;
  liveEventId?: string | null;
  title: string;
  description: string;
  thumbnailUrl?: string | null;
  startsAt: string;
  endsAt: string;
  status: ListWorldExperienceEventUpcomingItemStatusEnum;
  rsvpCount: number;
  /**
   * Signed-in reader only: whether they RSVPed.
   */
  going?: boolean | null;
  experienceName: string;
  iconUrl?: string | null;
}

export enum ListWorldExperienceEventUpcomingItemStatusEnum {
  Live = 'live',
  Cancelled = 'cancelled',
  Scheduled = 'scheduled',
  Ended = 'ended'
}

export function ListWorldExperienceEventUpcomingItemFromJSON(json: any): ListWorldExperienceEventUpcomingItem {
  return ListWorldExperienceEventUpcomingItemFromJSONTyped(json, false);
}

export function ListWorldExperienceEventUpcomingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceEventUpcomingItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'experienceId': json['experienceId'],
    'placeId': !exists(json, 'placeId') ? undefined : json['placeId'],
    'liveEventId': !exists(json, 'liveEventId') ? undefined : json['liveEventId'],
    'title': json['title'],
    'description': json['description'],
    'thumbnailUrl': !exists(json, 'thumbnailUrl') ? undefined : json['thumbnailUrl'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'status': json['status'],
    'rsvpCount': json['rsvpCount'],
    'going': !exists(json, 'going') ? undefined : json['going'],
    'experienceName': json['experienceName'],
    'iconUrl': !exists(json, 'iconUrl') ? undefined : json['iconUrl'],
  };
}

export function ListWorldExperienceEventUpcomingItemToJSON(value?: ListWorldExperienceEventUpcomingItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'experienceId': value.experienceId,
    'placeId': value.placeId,
    'liveEventId': value.liveEventId,
    'title': value.title,
    'description': value.description,
    'thumbnailUrl': value.thumbnailUrl,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'status': value.status,
    'rsvpCount': value.rsvpCount,
    'going': value.going,
    'experienceName': value.experienceName,
    'iconUrl': value.iconUrl,
  };
}

