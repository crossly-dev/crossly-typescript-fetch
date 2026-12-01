import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowRunOnResponseData,
  CreateWorkflowRunOnResponseDataFromJSON,
  CreateWorkflowRunOnResponseDataFromJSONTyped,
  CreateWorkflowRunOnResponseDataToJSON,
} from './CreateWorkflowRunOnResponseData.ts';

export interface CreateWorkflowRunOnResponse {
  data: CreateWorkflowRunOnResponseData;
}

export function CreateWorkflowRunOnResponseFromJSON(json: any): CreateWorkflowRunOnResponse {
  return CreateWorkflowRunOnResponseFromJSONTyped(json, false);
}

export function CreateWorkflowRunOnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunOnResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorkflowRunOnResponseDataFromJSON(json['data']),
  };
}

export function CreateWorkflowRunOnResponseToJSON(value?: CreateWorkflowRunOnResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorkflowRunOnResponseDataToJSON(value.data),
  };
}

