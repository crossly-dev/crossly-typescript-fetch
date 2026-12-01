import { exists, mapValues } from '../../runtime.ts';
export interface ListListingScheduledItem {
  /**
   * `publish:<listingId>` or `action:<actionId>`: unique within the queue.
   */
  key: string;
  listingId: string;
  title?: string | null;
  imageUrl?: string | null;
  /**
   * The listing's own status (draft, active...).
   */
  listingStatus: string;
  verb: ListListingScheduledItemVerbEnum;
  /**
   * null = every marketplace the listing is live on when it fires (delist / relist).
   */
  platforms?: Array<string> | null;
  runAt: string;
  /**
   * The scheduled_actions row; null for a publish.
   */
  actionId?: string | null;
}

export enum ListListingScheduledItemVerbEnum {
  Relist = 'relist',
  Delist = 'delist',
  Publish = 'publish'
}

export function ListListingScheduledItemFromJSON(json: any): ListListingScheduledItem {
  return ListListingScheduledItemFromJSONTyped(json, false);
}

export function ListListingScheduledItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingScheduledItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'listingId': json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'listingStatus': json['listingStatus'],
    'verb': json['verb'],
    'platforms': !exists(json, 'platforms') ? undefined : json['platforms'],
    'runAt': json['runAt'],
    'actionId': !exists(json, 'actionId') ? undefined : json['actionId'],
  };
}

export function ListListingScheduledItemToJSON(value?: ListListingScheduledItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'listingId': value.listingId,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'listingStatus': value.listingStatus,
    'verb': value.verb,
    'platforms': value.platforms,
    'runAt': value.runAt,
    'actionId': value.actionId,
  };
}

