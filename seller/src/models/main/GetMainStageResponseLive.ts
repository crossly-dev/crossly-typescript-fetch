import { exists, mapValues } from '../../runtime.ts';
import {
  GetMainStageResponseLiveLineup,
  GetMainStageResponseLiveLineupFromJSON,
  GetMainStageResponseLiveLineupFromJSONTyped,
  GetMainStageResponseLiveLineupToJSON,
} from './GetMainStageResponseLiveLineup.ts';

export interface GetMainStageResponseLive {
  id: string;
  title: string;
  kind: GetMainStageResponseLiveKindEnum;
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

export enum GetMainStageResponseLiveKindEnum {
  BrandLaunch = 'brand_launch',
  CreatorMeetup = 'creator_meetup',
  Festival = 'festival',
  Talk = 'talk',
  LiveSale = 'live_sale'
}

export function GetMainStageResponseLiveFromJSON(json: any): GetMainStageResponseLive {
  return GetMainStageResponseLiveFromJSONTyped(json, false);
}

export function GetMainStageResponseLiveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMainStageResponseLive {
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

export function GetMainStageResponseLiveToJSON(value?: GetMainStageResponseLive | null): any {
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

