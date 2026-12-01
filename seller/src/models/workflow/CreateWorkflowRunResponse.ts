import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowRunResponseData,
  CreateWorkflowRunResponseDataFromJSON,
  CreateWorkflowRunResponseDataFromJSONTyped,
  CreateWorkflowRunResponseDataToJSON,
} from './CreateWorkflowRunResponseData.ts';

export interface CreateWorkflowRunResponse {
  data: CreateWorkflowRunResponseData;
}

export function CreateWorkflowRunResponseFromJSON(json: any): CreateWorkflowRunResponse {
  return CreateWorkflowRunResponseFromJSONTyped(json, false);
}

export function CreateWorkflowRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorkflowRunResponseDataFromJSON(json['data']),
  };
}

export function CreateWorkflowRunResponseToJSON(value?: CreateWorkflowRunResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorkflowRunResponseDataToJSON(value.data),
  };
}

