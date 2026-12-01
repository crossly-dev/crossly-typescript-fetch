import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowRunRetryResponseData,
  CreateWorkflowRunRetryResponseDataFromJSON,
  CreateWorkflowRunRetryResponseDataFromJSONTyped,
  CreateWorkflowRunRetryResponseDataToJSON,
} from './CreateWorkflowRunRetryResponseData.ts';

export interface CreateWorkflowRunRetryResponse {
  data: CreateWorkflowRunRetryResponseData;
}

export function CreateWorkflowRunRetryResponseFromJSON(json: any): CreateWorkflowRunRetryResponse {
  return CreateWorkflowRunRetryResponseFromJSONTyped(json, false);
}

export function CreateWorkflowRunRetryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunRetryResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorkflowRunRetryResponseDataFromJSON(json['data']),
  };
}

export function CreateWorkflowRunRetryResponseToJSON(value?: CreateWorkflowRunRetryResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorkflowRunRetryResponseDataToJSON(value.data),
  };
}

