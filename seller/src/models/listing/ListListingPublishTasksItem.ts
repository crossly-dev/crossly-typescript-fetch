import { exists, mapValues } from '../../runtime.ts';
import {
  ListListingPublishTasksItemFailure,
  ListListingPublishTasksItemFailureFromJSON,
  ListListingPublishTasksItemFailureFromJSONTyped,
  ListListingPublishTasksItemFailureToJSON,
} from './ListListingPublishTasksItemFailure.ts';
import {
  ListListingPublishTasksItemSent,
  ListListingPublishTasksItemSentFromJSON,
  ListListingPublishTasksItemSentFromJSONTyped,
  ListListingPublishTasksItemSentToJSON,
} from './ListListingPublishTasksItemSent.ts';

export interface ListListingPublishTasksItem {
  id: string;
  bulkJobId: string;
  verb: ListListingPublishTasksItemVerbEnum;
  state: ListListingPublishTasksItemStateEnum;
  result: ListListingPublishTasksItemResultEnum;
  platform?: string | null;
  listingId?: string | null;
  platformListingId?: string | null;
  /**
   * The listing's title now, else the label captured when the task was planned.
   */
  title?: string | null;
  /**
   * The listing's first photo, when it still has one.
   */
  thumbnailUrl?: string | null;
  /**
   * When the job started (or was created).
   */
  startedAt: string;
  sent?: ListListingPublishTasksItemSent | null;
  failure?: ListListingPublishTasksItemFailure | null;
  /**
   * The bulk job a retry queued, when this task was retried.
   */
  retryBulkJobId?: string | null;
}

export enum ListListingPublishTasksItemVerbEnum {
  Relist = 'relist',
  Crosspost = 'crosspost',
  Delist = 'delist',
  Update = 'update'
}/**
*/
export enum ListListingPublishTasksItemStateEnum {
  Active = 'active',
  Failed = 'failed',
  Done = 'done'
}/**
*/
export enum ListListingPublishTasksItemResultEnum {
  Pending = 'pending',
  Completed = 'completed',
  Failed = 'failed',
  Retried = 'retried',
  Discarded = 'discarded',
  Resolved = 'resolved'
}

export function ListListingPublishTasksItemFromJSON(json: any): ListListingPublishTasksItem {
  return ListListingPublishTasksItemFromJSONTyped(json, false);
}

export function ListListingPublishTasksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListListingPublishTasksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'bulkJobId': json['bulkJobId'],
    'verb': json['verb'],
    'state': json['state'],
    'result': json['result'],
    'platform': !exists(json, 'platform') ? undefined : json['platform'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'thumbnailUrl': !exists(json, 'thumbnailUrl') ? undefined : json['thumbnailUrl'],
    'startedAt': json['startedAt'],
    'sent': !exists(json, 'sent') ? undefined : ListListingPublishTasksItemSentFromJSON(json['sent']),
    'failure': !exists(json, 'failure') ? undefined : ListListingPublishTasksItemFailureFromJSON(json['failure']),
    'retryBulkJobId': !exists(json, 'retryBulkJobId') ? undefined : json['retryBulkJobId'],
  };
}

export function ListListingPublishTasksItemToJSON(value?: ListListingPublishTasksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'bulkJobId': value.bulkJobId,
    'verb': value.verb,
    'state': value.state,
    'result': value.result,
    'platform': value.platform,
    'listingId': value.listingId,
    'platformListingId': value.platformListingId,
    'title': value.title,
    'thumbnailUrl': value.thumbnailUrl,
    'startedAt': value.startedAt,
    'sent': ListListingPublishTasksItemSentToJSON(value.sent),
    'failure': ListListingPublishTasksItemFailureToJSON(value.failure),
    'retryBulkJobId': value.retryBulkJobId,
  };
}

