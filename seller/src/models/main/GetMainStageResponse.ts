import { exists, mapValues } from '../../runtime.ts';
import {
  GetMainStageResponseHouse,
  GetMainStageResponseHouseFromJSON,
  GetMainStageResponseHouseFromJSONTyped,
  GetMainStageResponseHouseToJSON,
} from './GetMainStageResponseHouse.ts';
import {
  GetMainStageResponseLive,
  GetMainStageResponseLiveFromJSON,
  GetMainStageResponseLiveFromJSONTyped,
  GetMainStageResponseLiveToJSON,
} from './GetMainStageResponseLive.ts';
import {
  GetMainStageResponseStream,
  GetMainStageResponseStreamFromJSON,
  GetMainStageResponseStreamFromJSONTyped,
  GetMainStageResponseStreamToJSON,
} from './GetMainStageResponseStream.ts';
import {
  GetMainStageResponseUpcoming,
  GetMainStageResponseUpcomingFromJSON,
  GetMainStageResponseUpcomingFromJSONTyped,
  GetMainStageResponseUpcomingToJSON,
} from './GetMainStageResponseUpcoming.ts';

export interface GetMainStageResponse {
  slug: string;
  name: string;
  capacity: number;
  /**
   * People on the stage right now, across copies.
   */
  here: number;
  live?: GetMainStageResponseLive | null;
  upcoming: Array<GetMainStageResponseUpcoming>;
  stream?: GetMainStageResponseStream | null;
  house: GetMainStageResponseHouse;
}

export function GetMainStageResponseFromJSON(json: any): GetMainStageResponse {
  return GetMainStageResponseFromJSONTyped(json, false);
}

export function GetMainStageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMainStageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'name': json['name'],
    'capacity': json['capacity'],
    'here': json['here'],
    'live': !exists(json, 'live') ? undefined : GetMainStageResponseLiveFromJSON(json['live']),
    'upcoming': ((json['upcoming'] as Array<any>).map(GetMainStageResponseUpcomingFromJSON)),
    'stream': !exists(json, 'stream') ? undefined : GetMainStageResponseStreamFromJSON(json['stream']),
    'house': GetMainStageResponseHouseFromJSON(json['house']),
  };
}

export function GetMainStageResponseToJSON(value?: GetMainStageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'name': value.name,
    'capacity': value.capacity,
    'here': value.here,
    'live': GetMainStageResponseLiveToJSON(value.live),
    'upcoming': ((value.upcoming as Array<any>).map(GetMainStageResponseUpcomingToJSON)),
    'stream': GetMainStageResponseStreamToJSON(value.stream),
    'house': GetMainStageResponseHouseToJSON(value.house),
  };
}

