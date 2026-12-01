import { exists, mapValues } from '../../runtime.ts';
export interface GetLiveStreamAnalyticResponseDataTimeline {
  kind: GetLiveStreamAnalyticResponseDataTimelineKindEnum;
  at: string;
  /**
   * Seconds since the show started.
   */
  offsetSeconds: number;
  platformListingId?: string | null;
  title?: string | null;
  /**
   * auction: the closing (or current) bid; sale: what the buyer paid.
   */
  amountCents?: number | null;
  /**
   * pin: seconds pinned; auction: its length.
   */
  durationSeconds?: number | null;
}

export enum GetLiveStreamAnalyticResponseDataTimelineKindEnum {
  Sale = 'sale',
  Auction = 'auction',
  Pin = 'pin'
}

export function GetLiveStreamAnalyticResponseDataTimelineFromJSON(json: any): GetLiveStreamAnalyticResponseDataTimeline {
  return GetLiveStreamAnalyticResponseDataTimelineFromJSONTyped(json, false);
}

export function GetLiveStreamAnalyticResponseDataTimelineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamAnalyticResponseDataTimeline {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'at': json['at'],
    'offsetSeconds': json['offsetSeconds'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'amountCents': !exists(json, 'amountCents') ? undefined : json['amountCents'],
    'durationSeconds': !exists(json, 'durationSeconds') ? undefined : json['durationSeconds'],
  };
}

export function GetLiveStreamAnalyticResponseDataTimelineToJSON(value?: GetLiveStreamAnalyticResponseDataTimeline | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'at': value.at,
    'offsetSeconds': value.offsetSeconds,
    'platformListingId': value.platformListingId,
    'title': value.title,
    'amountCents': value.amountCents,
    'durationSeconds': value.durationSeconds,
  };
}

