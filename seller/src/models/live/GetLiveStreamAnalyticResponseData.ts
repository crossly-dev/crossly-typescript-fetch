import { exists, mapValues } from '../../runtime.ts';
import {
  GetLiveStreamAnalyticResponseDataItems,
  GetLiveStreamAnalyticResponseDataItemsFromJSON,
  GetLiveStreamAnalyticResponseDataItemsFromJSONTyped,
  GetLiveStreamAnalyticResponseDataItemsToJSON,
} from './GetLiveStreamAnalyticResponseDataItems.ts';
import {
  GetLiveStreamAnalyticResponseDataPoints,
  GetLiveStreamAnalyticResponseDataPointsFromJSON,
  GetLiveStreamAnalyticResponseDataPointsFromJSONTyped,
  GetLiveStreamAnalyticResponseDataPointsToJSON,
} from './GetLiveStreamAnalyticResponseDataPoints.ts';
import {
  GetLiveStreamAnalyticResponseDataTimeline,
  GetLiveStreamAnalyticResponseDataTimelineFromJSON,
  GetLiveStreamAnalyticResponseDataTimelineFromJSONTyped,
  GetLiveStreamAnalyticResponseDataTimelineToJSON,
} from './GetLiveStreamAnalyticResponseDataTimeline.ts';

export interface GetLiveStreamAnalyticResponseData {
  streamId: string;
  title: string;
  status: string;
  startedAt?: string | null;
  endedAt?: string | null;
  durationSeconds: number;
  peakViewers: number;
  avgViewers: number;
  /**
   * Average viewers × duration: the show's total watch time, minutes.
   */
  watchMinutes: number;
  grossCents: number;
  netCents: number;
  itemsSold: number;
  tipsCents: number;
  tipsCount: number;
  newFollowers: number;
  chatMessages: number;
  giveawayEntries: number;
  points: Array<GetLiveStreamAnalyticResponseDataPoints>;
  items: Array<GetLiveStreamAnalyticResponseDataItems>;
  timeline: Array<GetLiveStreamAnalyticResponseDataTimeline>;
  replayUrl?: string | null;
}

export function GetLiveStreamAnalyticResponseDataFromJSON(json: any): GetLiveStreamAnalyticResponseData {
  return GetLiveStreamAnalyticResponseDataFromJSONTyped(json, false);
}

export function GetLiveStreamAnalyticResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamAnalyticResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'streamId': json['streamId'],
    'title': json['title'],
    'status': json['status'],
    'startedAt': !exists(json, 'startedAt') ? undefined : json['startedAt'],
    'endedAt': !exists(json, 'endedAt') ? undefined : json['endedAt'],
    'durationSeconds': json['durationSeconds'],
    'peakViewers': json['peakViewers'],
    'avgViewers': json['avgViewers'],
    'watchMinutes': json['watchMinutes'],
    'grossCents': json['grossCents'],
    'netCents': json['netCents'],
    'itemsSold': json['itemsSold'],
    'tipsCents': json['tipsCents'],
    'tipsCount': json['tipsCount'],
    'newFollowers': json['newFollowers'],
    'chatMessages': json['chatMessages'],
    'giveawayEntries': json['giveawayEntries'],
    'points': ((json['points'] as Array<any>).map(GetLiveStreamAnalyticResponseDataPointsFromJSON)),
    'items': ((json['items'] as Array<any>).map(GetLiveStreamAnalyticResponseDataItemsFromJSON)),
    'timeline': ((json['timeline'] as Array<any>).map(GetLiveStreamAnalyticResponseDataTimelineFromJSON)),
    'replayUrl': !exists(json, 'replayUrl') ? undefined : json['replayUrl'],
  };
}

export function GetLiveStreamAnalyticResponseDataToJSON(value?: GetLiveStreamAnalyticResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'streamId': value.streamId,
    'title': value.title,
    'status': value.status,
    'startedAt': value.startedAt,
    'endedAt': value.endedAt,
    'durationSeconds': value.durationSeconds,
    'peakViewers': value.peakViewers,
    'avgViewers': value.avgViewers,
    'watchMinutes': value.watchMinutes,
    'grossCents': value.grossCents,
    'netCents': value.netCents,
    'itemsSold': value.itemsSold,
    'tipsCents': value.tipsCents,
    'tipsCount': value.tipsCount,
    'newFollowers': value.newFollowers,
    'chatMessages': value.chatMessages,
    'giveawayEntries': value.giveawayEntries,
    'points': ((value.points as Array<any>).map(GetLiveStreamAnalyticResponseDataPointsToJSON)),
    'items': ((value.items as Array<any>).map(GetLiveStreamAnalyticResponseDataItemsToJSON)),
    'timeline': ((value.timeline as Array<any>).map(GetLiveStreamAnalyticResponseDataTimelineToJSON)),
    'replayUrl': value.replayUrl,
  };
}

