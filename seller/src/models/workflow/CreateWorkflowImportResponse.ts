import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowImportResponseData,
  CreateWorkflowImportResponseDataFromJSON,
  CreateWorkflowImportResponseDataFromJSONTyped,
  CreateWorkflowImportResponseDataToJSON,
} from './CreateWorkflowImportResponseData.ts';

export interface CreateWorkflowImportResponse {
  data: CreateWorkflowImportResponseData;
}

export function CreateWorkflowImportResponseFromJSON(json: any): CreateWorkflowImportResponse {
  return CreateWorkflowImportResponseFromJSONTyped(json, false);
}

export function CreateWorkflowImportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowImportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateWorkflowImportResponseDataFromJSON(json['data']),
  };
}

export function CreateWorkflowImportResponseToJSON(value?: CreateWorkflowImportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateWorkflowImportResponseDataToJSON(value.data),
  };
}

