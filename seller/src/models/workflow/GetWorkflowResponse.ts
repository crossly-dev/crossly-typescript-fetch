import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowResponseData,
  GetWorkflowResponseDataFromJSON,
  GetWorkflowResponseDataFromJSONTyped,
  GetWorkflowResponseDataToJSON,
} from './GetWorkflowResponseData.ts';

export interface GetWorkflowResponse {
  data: GetWorkflowResponseData;
}

export function GetWorkflowResponseFromJSON(json: any): GetWorkflowResponse {
  return GetWorkflowResponseFromJSONTyped(json, false);
}

export function GetWorkflowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetWorkflowResponseDataFromJSON(json['data']),
  };
}

export function GetWorkflowResponseToJSON(value?: GetWorkflowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetWorkflowResponseDataToJSON(value.data),
  };
}

