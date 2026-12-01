import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingPublishTaskRetryResponseDataSkipped {
  taskId: string;
  reason: string;
}

export function CreateListingPublishTaskRetryResponseDataSkippedFromJSON(json: any): CreateListingPublishTaskRetryResponseDataSkipped {
  return CreateListingPublishTaskRetryResponseDataSkippedFromJSONTyped(json, false);
}

export function CreateListingPublishTaskRetryResponseDataSkippedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingPublishTaskRetryResponseDataSkipped {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'taskId': json['taskId'],
    'reason': json['reason'],
  };
}

export function CreateListingPublishTaskRetryResponseDataSkippedToJSON(value?: CreateListingPublishTaskRetryResponseDataSkipped | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'taskId': value.taskId,
    'reason': value.reason,
  };
}

