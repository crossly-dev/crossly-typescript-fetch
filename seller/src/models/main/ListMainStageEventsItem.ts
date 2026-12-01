import { exists, mapValues } from '../../runtime.ts';
import {
  GetMainStageResponseLiveLineup,
  GetMainStageResponseLiveLineupFromJSON,
  GetMainStageResponseLiveLineupFromJSONTyped,
  GetMainStageResponseLiveLineupToJSON,
} from './GetMainStageResponseLiveLineup.ts';

export interface ListMainStageEventsItem {
  id: string;
  title: string;
  kind: ListMainStageEventsItemKindEnum;
  about?: string | null;
  startsAt: string;
  endsAt: string;
  cancelledAt?: string | null;
  lineup: Array<GetMainStageResponseLiveLineup>;
  /**
   * The festival this show is part of, if any.
   */
  festivalId?: string | null;
}

export enum ListMainStageEventsItemKindEnum {
  BrandLaunch = 'brand_launch',
  CreatorMeetup = 'creator_meetup',
  Festival = 'festival',
  Talk = 'talk',
  LiveSale = 'live_sale'
}

export function ListMainStageEventsItemFromJSON(json: any): ListMainStageEventsItem {
  return ListMainStageEventsItemFromJSONTyped(json, false);
}

export function ListMainStageEventsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMainStageEventsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'kind': json['kind'],
    'about': !exists(json, 'about') ? undefined : json['about'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'cancelledAt': !exists(json, 'cancelledAt') ? undefined : json['cancelledAt'],
    'lineup': ((json['lineup'] as Array<any>).map(GetMainStageResponseLiveLineupFromJSON)),
    'festivalId': !exists(json, 'festivalId') ? undefined : json['festivalId'],
  };
}

export function ListMainStageEventsItemToJSON(value?: ListMainStageEventsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'kind': value.kind,
    'about': value.about,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'cancelledAt': value.cancelledAt,
    'lineup': ((value.lineup as Array<any>).map(GetMainStageResponseLiveLineupToJSON)),
    'festivalId': value.festivalId,
  };
}

