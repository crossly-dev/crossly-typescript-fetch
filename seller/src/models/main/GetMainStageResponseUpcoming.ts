import { exists, mapValues } from '../../runtime.ts';
export interface GetMainStageResponseUpcoming {
  id: string;
  title: string;
  kind: GetMainStageResponseUpcomingKindEnum;
  about?: string | null;
  startsAt: string;
  endsAt: string;
  cancelledAt?: string | null;
  lineup: Array<{ [key: string]: any; }>;
  /**
   * The festival this show is part of, if any.
   */
  festivalId?: string | null;
}

export enum GetMainStageResponseUpcomingKindEnum {
  BrandLaunch = 'brand_launch',
  CreatorMeetup = 'creator_meetup',
  Festival = 'festival',
  Talk = 'talk',
  LiveSale = 'live_sale'
}

export function GetMainStageResponseUpcomingFromJSON(json: any): GetMainStageResponseUpcoming {
  return GetMainStageResponseUpcomingFromJSONTyped(json, false);
}

export function GetMainStageResponseUpcomingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMainStageResponseUpcoming {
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
    'lineup': json['lineup'],
    'festivalId': !exists(json, 'festivalId') ? undefined : json['festivalId'],
  };
}

export function GetMainStageResponseUpcomingToJSON(value?: GetMainStageResponseUpcoming | null): any {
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
    'lineup': value.lineup,
    'festivalId': value.festivalId,
  };
}

