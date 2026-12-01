import { exists, mapValues } from '../../runtime.ts';
export interface GetMainStageResponseHouseNow {
  kind: GetMainStageResponseHouseNowKindEnum;
  /**
   * Always true: the stage and boards mark these as the house's, never a booking.
   */
  house: boolean;
  title: string;
  about: string;
  startsAt: string;
  endsAt: string;
  /**
   * Where a tap goes (a drop, the arcade's contests), or null.
   */
  href?: string | null;
  /**
   * A replay's playable URL for the big screen, or null.
   */
  playbackUrl?: string | null;
  coverImageUrl?: string | null;
}

export enum GetMainStageResponseHouseNowKindEnum {
  MusicSet = 'music_set',
  Replay = 'replay',
  DropWatch = 'drop_watch',
  Contest = 'contest'
}

export function GetMainStageResponseHouseNowFromJSON(json: any): GetMainStageResponseHouseNow {
  return GetMainStageResponseHouseNowFromJSONTyped(json, false);
}

export function GetMainStageResponseHouseNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMainStageResponseHouseNow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'house': json['house'],
    'title': json['title'],
    'about': json['about'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'href': !exists(json, 'href') ? undefined : json['href'],
    'playbackUrl': !exists(json, 'playbackUrl') ? undefined : json['playbackUrl'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
  };
}

export function GetMainStageResponseHouseNowToJSON(value?: GetMainStageResponseHouseNow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'house': value.house,
    'title': value.title,
    'about': value.about,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'href': value.href,
    'playbackUrl': value.playbackUrl,
    'coverImageUrl': value.coverImageUrl,
  };
}

