import { exists, mapValues } from '../../runtime.ts';
export interface CreateAutomationSharingScheduleRunResponseData {
  id: string;
  runId: string;
}

export function CreateAutomationSharingScheduleRunResponseDataFromJSON(json: any): CreateAutomationSharingScheduleRunResponseData {
  return CreateAutomationSharingScheduleRunResponseDataFromJSONTyped(json, false);
}

export function CreateAutomationSharingScheduleRunResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationSharingScheduleRunResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'runId': json['runId'],
  };
}

export function CreateAutomationSharingScheduleRunResponseDataToJSON(value?: CreateAutomationSharingScheduleRunResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'runId': value.runId,
  };
}

