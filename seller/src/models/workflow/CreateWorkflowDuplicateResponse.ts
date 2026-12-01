import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowDuplicateResponseData,
  CreateWorkflowDuplicateResponseDataFromJSON,
  CreateWorkflowDuplicateResponseDataFromJSONTyped,
  CreateWorkflowDuplicateResponseDataToJSON,
} from './CreateWorkflowDuplicateResponseData.ts';

export interface CreateWorkflowDuplicateResponse {
  data: CreateWorkflowDuplicateResponseData;
}

export function CreateWorkflowDuplicateResponseFromJSON(json: any): CreateWorkflowDuplicateResponse {
  return CreateWorkflowDuplicateResponseFromJSONTyped(json, false);
}

export function CreateWorkflowDuplicateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowDuplicateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorkflowDuplicateResponseDataFromJSON(json['data']),
  };
}

export function CreateWorkflowDuplicateResponseToJSON(value?: CreateWorkflowDuplicateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorkflowDuplicateResponseDataToJSON(value.data),
  };
}

