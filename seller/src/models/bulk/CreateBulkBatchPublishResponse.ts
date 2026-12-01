import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBulkBatchPublishResponseMerged,
  CreateBulkBatchPublishResponseMergedFromJSON,
  CreateBulkBatchPublishResponseMergedFromJSONTyped,
  CreateBulkBatchPublishResponseMergedToJSON,
} from './CreateBulkBatchPublishResponseMerged.ts';
import {
  CreateBulkBatchPublishResponseSkipped,
  CreateBulkBatchPublishResponseSkippedFromJSON,
  CreateBulkBatchPublishResponseSkippedFromJSONTyped,
  CreateBulkBatchPublishResponseSkippedToJSON,
} from './CreateBulkBatchPublishResponseSkipped.ts';

export interface CreateBulkBatchPublishResponse {
  /**
   * Every listing the publish produced or added to.
   */
  listingIds: Array<string>;
  /**
   * New listings created.
   */
  published: number;
  /**
   * Rows that added quantity to an existing listing instead of a twin.
   */
  merged: Array<CreateBulkBatchPublishResponseMerged>;
  skipped: Array<CreateBulkBatchPublishResponseSkipped>;
  /**
   * merged.length, for clients that only show a count.
   */
  mergedCount: number;
  /**
   * The tracked crosspost (live only); null for drafts only.
   */
  bulkJobId?: string | null;
  /**
   * = bulkJobId (the seller app's name).
   */
  jobId?: string | null;
  live: boolean;
  destinations: Array<string>;
}

export function CreateBulkBatchPublishResponseFromJSON(json: any): CreateBulkBatchPublishResponse {
  return CreateBulkBatchPublishResponseFromJSONTyped(json, false);
}

export function CreateBulkBatchPublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchPublishResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': json['listingIds'],
    'published': json['published'],
    'merged': ((json['merged'] as Array<any>).map(CreateBulkBatchPublishResponseMergedFromJSON)),
    'skipped': ((json['skipped'] as Array<any>).map(CreateBulkBatchPublishResponseSkippedFromJSON)),
    'mergedCount': json['mergedCount'],
    'bulkJobId': !exists(json, 'bulkJobId') ? undefined : json['bulkJobId'],
    'jobId': !exists(json, 'jobId') ? undefined : json['jobId'],
    'live': json['live'],
    'destinations': json['destinations'],
  };
}

export function CreateBulkBatchPublishResponseToJSON(value?: CreateBulkBatchPublishResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingIds': value.listingIds,
    'published': value.published,
    'merged': ((value.merged as Array<any>).map(CreateBulkBatchPublishResponseMergedToJSON)),
    'skipped': ((value.skipped as Array<any>).map(CreateBulkBatchPublishResponseSkippedToJSON)),
    'mergedCount': value.mergedCount,
    'bulkJobId': value.bulkJobId,
    'jobId': value.jobId,
    'live': value.live,
    'destinations': value.destinations,
  };
}

