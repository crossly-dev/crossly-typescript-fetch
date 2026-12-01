import { exists, mapValues } from '../../runtime.ts';
export interface CreateStoryItem {
  id: string;
  createdAt: Date;
  expiresAt: Date;
  publishAt?: Date | null;
  sellerUserId: string;
  position: number;
  batchId?: string | null;
  viewCount: number;
  caption?: string | null;
  audience: string;
  mediaUrl: string;
  fit: string;
  mediaKind: string;
  taggedListingIds?: Array<string> | null;
  autoKey?: string | null;
}

export function CreateStoryItemFromJSON(json: any): CreateStoryItem {
  return CreateStoryItemFromJSONTyped(json, false);
}

export function CreateStoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoryItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'expiresAt': (new Date(json['expiresAt'])),
    'publishAt': !exists(json, 'publishAt') ? undefined : (json['publishAt'] === null ? null : new Date(json['publishAt'])),
    'sellerUserId': json['sellerUserId'],
    'position': json['position'],
    'batchId': !exists(json, 'batchId') ? undefined : json['batchId'],
    'viewCount': json['viewCount'],
    'caption': !exists(json, 'caption') ? undefined : json['caption'],
    'audience': json['audience'],
    'mediaUrl': json['mediaUrl'],
    'fit': json['fit'],
    'mediaKind': json['mediaKind'],
    'taggedListingIds': !exists(json, 'taggedListingIds') ? undefined : json['taggedListingIds'],
    'autoKey': !exists(json, 'autoKey') ? undefined : json['autoKey'],
  };
}

export function CreateStoryItemToJSON(value?: CreateStoryItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'expiresAt': (value.expiresAt.toISOString()),
    'publishAt': value.publishAt === undefined ? undefined : (value.publishAt === null ? null : value.publishAt.toISOString()),
    'sellerUserId': value.sellerUserId,
    'position': value.position,
    'batchId': value.batchId,
    'viewCount': value.viewCount,
    'caption': value.caption,
    'audience': value.audience,
    'mediaUrl': value.mediaUrl,
    'fit': value.fit,
    'mediaKind': value.mediaKind,
    'taggedListingIds': value.taggedListingIds,
    'autoKey': value.autoKey,
  };
}

