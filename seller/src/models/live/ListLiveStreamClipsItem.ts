import { exists, mapValues } from '../../runtime.ts';
import {
  ListLiveStreamClipsItemItems,
  ListLiveStreamClipsItemItemsFromJSON,
  ListLiveStreamClipsItemItemsFromJSONTyped,
  ListLiveStreamClipsItemItemsToJSON,
} from './ListLiveStreamClipsItemItems.ts';

export interface ListLiveStreamClipsItem {
  id: string;
  streamId: string;
  storeId?: string | null;
  title: string;
  videoUid: string;
  playbackUrl?: string | null;
  thumbnailUrl?: string | null;
  startSec: number;
  endSec: number;
  listingIds: Array<string>;
  items: Array<ListLiveStreamClipsItemItems>;
  createdAt: string;
}

export function ListLiveStreamClipsItemFromJSON(json: any): ListLiveStreamClipsItem {
  return ListLiveStreamClipsItemFromJSONTyped(json, false);
}

export function ListLiveStreamClipsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLiveStreamClipsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'streamId': json['streamId'],
    'storeId': !exists(json, 'storeId') ? undefined : json['storeId'],
    'title': json['title'],
    'videoUid': json['videoUid'],
    'playbackUrl': !exists(json, 'playbackUrl') ? undefined : json['playbackUrl'],
    'thumbnailUrl': !exists(json, 'thumbnailUrl') ? undefined : json['thumbnailUrl'],
    'startSec': json['startSec'],
    'endSec': json['endSec'],
    'listingIds': json['listingIds'],
    'items': ((json['items'] as Array<any>).map(ListLiveStreamClipsItemItemsFromJSON)),
    'createdAt': json['createdAt'],
  };
}

export function ListLiveStreamClipsItemToJSON(value?: ListLiveStreamClipsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'streamId': value.streamId,
    'storeId': value.storeId,
    'title': value.title,
    'videoUid': value.videoUid,
    'playbackUrl': value.playbackUrl,
    'thumbnailUrl': value.thumbnailUrl,
    'startSec': value.startSec,
    'endSec': value.endSec,
    'listingIds': value.listingIds,
    'items': ((value.items as Array<any>).map(ListLiveStreamClipsItemItemsToJSON)),
    'createdAt': value.createdAt,
  };
}

