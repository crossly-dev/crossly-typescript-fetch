import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowRunOnResponseData {
  runId: string;
  triggerNodeId: string;
  itemCount: number;
  workflowId: string;
}

export function CreateWorkflowRunOnResponseDataFromJSON(json: any): CreateWorkflowRunOnResponseData {
  return CreateWorkflowRunOnResponseDataFromJSONTyped(json, false);
}

export function CreateWorkflowRunOnResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunOnResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'runId': json['runId'],
    'triggerNodeId': json['triggerNodeId'],
    'itemCount': json['itemCount'],
    'workflowId': json['workflowId'],
  };
}

export function CreateWorkflowRunOnResponseDataToJSON(value?: CreateWorkflowRunOnResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'runId': value.runId,
    'triggerNodeId': value.triggerNodeId,
    'itemCount': value.itemCount,
    'workflowId': value.workflowId,
  };
}

