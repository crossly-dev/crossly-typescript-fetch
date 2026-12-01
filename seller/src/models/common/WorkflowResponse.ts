import { exists, mapValues } from '../../runtime.ts';
import {
  WorkflowResponseData,
  WorkflowResponseDataFromJSON,
  WorkflowResponseDataFromJSONTyped,
  WorkflowResponseDataToJSON,
} from './WorkflowResponseData.ts';

export interface WorkflowResponse {
  data: WorkflowResponseData;
}

export function WorkflowResponseFromJSON(json: any): WorkflowResponse {
  return WorkflowResponseFromJSONTyped(json, false);
}

export function WorkflowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorkflowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': WorkflowResponseDataFromJSON(json['data']),
  };
}

export function WorkflowResponseToJSON(value?: WorkflowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': WorkflowResponseDataToJSON(value.data),
  };
}

