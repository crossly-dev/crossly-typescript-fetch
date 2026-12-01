import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowRunCancelResponseData,
  CreateWorkflowRunCancelResponseDataFromJSON,
  CreateWorkflowRunCancelResponseDataFromJSONTyped,
  CreateWorkflowRunCancelResponseDataToJSON,
} from './CreateWorkflowRunCancelResponseData.ts';

export interface CreateWorkflowRunCancelResponse {
  data: CreateWorkflowRunCancelResponseData;
}

export function CreateWorkflowRunCancelResponseFromJSON(json: any): CreateWorkflowRunCancelResponse {
  return CreateWorkflowRunCancelResponseFromJSONTyped(json, false);
}

export function CreateWorkflowRunCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunCancelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorkflowRunCancelResponseDataFromJSON(json['data']),
  };
}

export function CreateWorkflowRunCancelResponseToJSON(value?: CreateWorkflowRunCancelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorkflowRunCancelResponseDataToJSON(value.data),
  };
}

