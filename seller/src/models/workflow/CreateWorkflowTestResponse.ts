import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowTestResponseData,
  CreateWorkflowTestResponseDataFromJSON,
  CreateWorkflowTestResponseDataFromJSONTyped,
  CreateWorkflowTestResponseDataToJSON,
} from './CreateWorkflowTestResponseData.ts';

export interface CreateWorkflowTestResponse {
  data: CreateWorkflowTestResponseData;
}

export function CreateWorkflowTestResponseFromJSON(json: any): CreateWorkflowTestResponse {
  return CreateWorkflowTestResponseFromJSONTyped(json, false);
}

export function CreateWorkflowTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowTestResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorkflowTestResponseDataFromJSON(json['data']),
  };
}

export function CreateWorkflowTestResponseToJSON(value?: CreateWorkflowTestResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorkflowTestResponseDataToJSON(value.data),
  };
}

