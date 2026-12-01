import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowResponseData,
  CreateWorkflowResponseDataFromJSON,
  CreateWorkflowResponseDataFromJSONTyped,
  CreateWorkflowResponseDataToJSON,
} from './CreateWorkflowResponseData.ts';

export interface CreateWorkflowResponse {
  data: CreateWorkflowResponseData;
}

export function CreateWorkflowResponseFromJSON(json: any): CreateWorkflowResponse {
  return CreateWorkflowResponseFromJSONTyped(json, false);
}

export function CreateWorkflowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorkflowResponseDataFromJSON(json['data']),
  };
}

export function CreateWorkflowResponseToJSON(value?: CreateWorkflowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorkflowResponseDataToJSON(value.data),
  };
}

