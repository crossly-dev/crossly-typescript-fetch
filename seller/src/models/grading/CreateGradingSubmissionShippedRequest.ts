import { exists, mapValues } from '../../runtime.ts';
export interface CreateGradingSubmissionShippedRequest {
  tracking?: string | null;
}

export function CreateGradingSubmissionShippedRequestFromJSON(json: any): CreateGradingSubmissionShippedRequest {
  return CreateGradingSubmissionShippedRequestFromJSONTyped(json, false);
}

export function CreateGradingSubmissionShippedRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGradingSubmissionShippedRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tracking': !exists(json, 'tracking') ? undefined : json['tracking'],
  };
}

export function CreateGradingSubmissionShippedRequestToJSON(value?: CreateGradingSubmissionShippedRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tracking': value.tracking,
  };
}

