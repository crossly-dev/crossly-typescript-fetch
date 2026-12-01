import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowChainRunNowResponse {
  success: boolean;
  runId: string;
}

export function CreateWorkflowChainRunNowResponseFromJSON(json: any): CreateWorkflowChainRunNowResponse {
  return CreateWorkflowChainRunNowResponseFromJSONTyped(json, false);
}

export function CreateWorkflowChainRunNowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowChainRunNowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'success': json['success'],
    'runId': json['runId'],
  };
}

export function CreateWorkflowChainRunNowResponseToJSON(value?: CreateWorkflowChainRunNowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'success': value.success,
    'runId': value.runId,
  };
}

