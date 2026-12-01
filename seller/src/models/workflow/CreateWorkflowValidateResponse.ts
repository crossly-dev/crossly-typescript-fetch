import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowValidateResponseData,
  CreateWorkflowValidateResponseDataFromJSON,
  CreateWorkflowValidateResponseDataFromJSONTyped,
  CreateWorkflowValidateResponseDataToJSON,
} from './CreateWorkflowValidateResponseData.ts';

export interface CreateWorkflowValidateResponse {
  data: CreateWorkflowValidateResponseData;
}

export function CreateWorkflowValidateResponseFromJSON(json: any): CreateWorkflowValidateResponse {
  return CreateWorkflowValidateResponseFromJSONTyped(json, false);
}

export function CreateWorkflowValidateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowValidateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorkflowValidateResponseDataFromJSON(json['data']),
  };
}

export function CreateWorkflowValidateResponseToJSON(value?: CreateWorkflowValidateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorkflowValidateResponseDataToJSON(value.data),
  };
}

