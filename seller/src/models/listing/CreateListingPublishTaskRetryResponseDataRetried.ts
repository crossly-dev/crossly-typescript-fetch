import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingPublishTaskRetryResponseDataRetried {
  taskId: string;
  bulkJobId: string;
}

export function CreateListingPublishTaskRetryResponseDataRetriedFromJSON(json: any): CreateListingPublishTaskRetryResponseDataRetried {
  return CreateListingPublishTaskRetryResponseDataRetriedFromJSONTyped(json, false);
}

export function CreateListingPublishTaskRetryResponseDataRetriedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPublishTaskRetryResponseDataRetried {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'taskId': json['taskId'],
    'bulkJobId': json['bulkJobId'],
  };
}

export function CreateListingPublishTaskRetryResponseDataRetriedToJSON(value?: CreateListingPublishTaskRetryResponseDataRetried | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'taskId': value.taskId,
    'bulkJobId': value.bulkJobId,
  };
}

