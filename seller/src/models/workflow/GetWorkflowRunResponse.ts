import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowRunResponseData,
  GetWorkflowRunResponseDataFromJSON,
  GetWorkflowRunResponseDataFromJSONTyped,
  GetWorkflowRunResponseDataToJSON,
} from './GetWorkflowRunResponseData.ts';

export interface GetWorkflowRunResponse {
  data: GetWorkflowRunResponseData;
}

export function GetWorkflowRunResponseFromJSON(json: any): GetWorkflowRunResponse {
  return GetWorkflowRunResponseFromJSONTyped(json, false);
}

export function GetWorkflowRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowRunResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorkflowRunResponseDataFromJSON(json['data']),
  };
}

export function GetWorkflowRunResponseToJSON(value?: GetWorkflowRunResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorkflowRunResponseDataToJSON(value.data),
  };
}

