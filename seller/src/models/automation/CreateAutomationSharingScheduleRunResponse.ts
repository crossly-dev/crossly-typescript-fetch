import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAutomationSharingScheduleRunResponseData,
  CreateAutomationSharingScheduleRunResponseDataFromJSON,
  CreateAutomationSharingScheduleRunResponseDataFromJSONTyped,
  CreateAutomationSharingScheduleRunResponseDataToJSON,
} from './CreateAutomationSharingScheduleRunResponseData.ts';

export interface CreateAutomationSharingScheduleRunResponse {
  data: CreateAutomationSharingScheduleRunResponseData;
}

export function CreateAutomationSharingScheduleRunResponseFromJSON(json: any): CreateAutomationSharingScheduleRunResponse {
  return CreateAutomationSharingScheduleRunResponseFromJSONTyped(json, false);
}

export function CreateAutomationSharingScheduleRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationSharingScheduleRunResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateAutomationSharingScheduleRunResponseDataFromJSON(json['data']),
  };
}

export function CreateAutomationSharingScheduleRunResponseToJSON(value?: CreateAutomationSharingScheduleRunResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateAutomationSharingScheduleRunResponseDataToJSON(value.data),
  };
}

