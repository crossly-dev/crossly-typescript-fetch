import { exists, mapValues } from '../../runtime.ts';
export interface ListLiveStreamsItem {
  id: string;
  title: string;
  description?: string | null;
  coverImageUrl?: string | null;
  category?: string | null;
  status: string;
  scheduledAt: string;
  startedAt?: string | null;
  endedAt?: string | null;
  replayUrl?: string | null;
  pinnedPlatformListingId?: string | null;
  connectionMethod?: string | null;
  peakViewers: number;
}

export function ListLiveStreamsItemFromJSON(json: any): ListLiveStreamsItem {
  return ListLiveStreamsItemFromJSONTyped(json, false);
}

export function ListLiveStreamsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveStreamsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'status': json['status'],
    'scheduledAt': json['scheduledAt'],
    'startedAt': !exists(json, 'startedAt') ? undefined : json['startedAt'],
    'endedAt': !exists(json, 'endedAt') ? undefined : json['endedAt'],
    'replayUrl': !exists(json, 'replayUrl') ? undefined : json['replayUrl'],
    'pinnedPlatformListingId': !exists(json, 'pinnedPlatformListingId') ? undefined : json['pinnedPlatformListingId'],
    'connectionMethod': !exists(json, 'connectionMethod') ? undefined : json['connectionMethod'],
    'peakViewers': json['peakViewers'],
  };
}

export function ListLiveStreamsItemToJSON(value?: ListLiveStreamsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'category': value.category,
    'status': value.status,
    'scheduledAt': value.scheduledAt,
    'startedAt': value.startedAt,
    'endedAt': value.endedAt,
    'replayUrl': value.replayUrl,
    'pinnedPlatformListingId': value.pinnedPlatformListingId,
    'connectionMethod': value.connectionMethod,
    'peakViewers': value.peakViewers,
  };
}

