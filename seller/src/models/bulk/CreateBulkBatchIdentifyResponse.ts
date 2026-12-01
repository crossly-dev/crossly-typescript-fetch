import { exists, mapValues } from '../../runtime.ts';
export interface CreateBulkBatchIdentifyResponse {
  queued: number;
  jobId?: string | null;
}

export function CreateBulkBatchIdentifyResponseFromJSON(json: any): CreateBulkBatchIdentifyResponse {
  return CreateBulkBatchIdentifyResponseFromJSONTyped(json, false);
}

export function CreateBulkBatchIdentifyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBulkBatchIdentifyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'queued': json['queued'],
    'jobId': !exists(json, 'jobId') ? undefined : json['jobId'],
  };
}

export function CreateBulkBatchIdentifyResponseToJSON(value?: CreateBulkBatchIdentifyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'queued': value.queued,
    'jobId': value.jobId,
  };
}

