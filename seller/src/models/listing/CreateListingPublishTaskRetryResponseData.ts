import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingPublishTaskRetryResponseDataRetried,
  CreateListingPublishTaskRetryResponseDataRetriedFromJSON,
  CreateListingPublishTaskRetryResponseDataRetriedFromJSONTyped,
  CreateListingPublishTaskRetryResponseDataRetriedToJSON,
} from './CreateListingPublishTaskRetryResponseDataRetried.ts';
import {
  CreateListingPublishTaskRetryResponseDataSkipped,
  CreateListingPublishTaskRetryResponseDataSkippedFromJSON,
  CreateListingPublishTaskRetryResponseDataSkippedFromJSONTyped,
  CreateListingPublishTaskRetryResponseDataSkippedToJSON,
} from './CreateListingPublishTaskRetryResponseDataSkipped.ts';

export interface CreateListingPublishTaskRetryResponseData {
  /**
   * Tasks a retry was queued for, with the job that carries the new attempt.
   */
  retried: Array<CreateListingPublishTaskRetryResponseDataRetried>;
  /**
   * Tasks not retried, and why (already live, not failed, a plan limit...).
   */
  skipped: Array<CreateListingPublishTaskRetryResponseDataSkipped>;
}

export function CreateListingPublishTaskRetryResponseDataFromJSON(json: any): CreateListingPublishTaskRetryResponseData {
  return CreateListingPublishTaskRetryResponseDataFromJSONTyped(json, false);
}

export function CreateListingPublishTaskRetryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPublishTaskRetryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'retried': ((json['retried'] as Array<any>).map(CreateListingPublishTaskRetryResponseDataRetriedFromJSON)),
    'skipped': ((json['skipped'] as Array<any>).map(CreateListingPublishTaskRetryResponseDataSkippedFromJSON)),
  };
}

export function CreateListingPublishTaskRetryResponseDataToJSON(value?: CreateListingPublishTaskRetryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'retried': ((value.retried as Array<any>).map(CreateListingPublishTaskRetryResponseDataRetriedToJSON)),
    'skipped': ((value.skipped as Array<any>).map(CreateListingPublishTaskRetryResponseDataSkippedToJSON)),
  };
}

