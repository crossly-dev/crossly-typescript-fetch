import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowRunRetryResponseData {
  runId: string;
  retryOfRunId: string;
}

export function CreateWorkflowRunRetryResponseDataFromJSON(json: any): CreateWorkflowRunRetryResponseData {
  return CreateWorkflowRunRetryResponseDataFromJSONTyped(json, false);
}

export function CreateWorkflowRunRetryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunRetryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'runId': json['runId'],
    'retryOfRunId': json['retryOfRunId'],
  };
}

export function CreateWorkflowRunRetryResponseDataToJSON(value?: CreateWorkflowRunRetryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'runId': value.runId,
    'retryOfRunId': value.retryOfRunId,
  };
}

