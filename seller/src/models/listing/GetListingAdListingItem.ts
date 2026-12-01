import { exists, mapValues } from '../../runtime.ts';
export interface GetListingAdListingItem {
  platform: string;
  platformListingId: string;
  program: string;
  status: GetListingAdListingItemStatusEnum;
  campaignId?: string | null;
  campaignName?: string | null;
  ratePct?: number | null;
  bidCents?: number | null;
  error?: string | null;
  lastSyncedAt?: string | null;
}

export enum GetListingAdListingItemStatusEnum {
  Live = 'live',
  Paused = 'paused',
  Pending = 'pending',
  Failed = 'failed',
  Ended = 'ended',
  Rejected = 'rejected',
  Removed = 'removed',
  NotPromoted = 'not_promoted',
  NeedsCapture = 'needs_capture'
}

export function GetListingAdListingItemFromJSON(json: any): GetListingAdListingItem {
  return GetListingAdListingItemFromJSONTyped(json, false);
}

export function GetListingAdListingItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingAdListingItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'platformListingId': json['platformListingId'],
    'program': json['program'],
    'status': json['status'],
    'campaignId': !exists(json, 'campaignId') ? undefined : json['campaignId'],
    'campaignName': !exists(json, 'campaignName') ? undefined : json['campaignName'],
    'ratePct': !exists(json, 'ratePct') ? undefined : json['ratePct'],
    'bidCents': !exists(json, 'bidCents') ? undefined : json['bidCents'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'lastSyncedAt': !exists(json, 'lastSyncedAt') ? undefined : json['lastSyncedAt'],
  };
}

export function GetListingAdListingItemToJSON(value?: GetListingAdListingItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'platformListingId': value.platformListingId,
    'program': value.program,
    'status': value.status,
    'campaignId': value.campaignId,
    'campaignName': value.campaignName,
    'ratePct': value.ratePct,
    'bidCents': value.bidCents,
    'error': value.error,
    'lastSyncedAt': value.lastSyncedAt,
  };
}

