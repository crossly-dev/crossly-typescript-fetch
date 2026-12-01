import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteWorkflowResponseData,
  DeleteWorkflowResponseDataFromJSON,
  DeleteWorkflowResponseDataFromJSONTyped,
  DeleteWorkflowResponseDataToJSON,
} from './DeleteWorkflowResponseData.ts';

export interface DeleteWorkflowResponse {
  data: DeleteWorkflowResponseData;
}

export function DeleteWorkflowResponseFromJSON(json: any): DeleteWorkflowResponse {
  return DeleteWorkflowResponseFromJSONTyped(json, false);
}

export function DeleteWorkflowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorkflowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteWorkflowResponseDataFromJSON(json['data']),
  };
}

export function DeleteWorkflowResponseToJSON(value?: DeleteWorkflowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteWorkflowResponseDataToJSON(value.data),
  };
}

