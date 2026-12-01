import { exists, mapValues } from '../../runtime.ts';
import {
  ListAutomationSharingSchedulesItem,
  ListAutomationSharingSchedulesItemFromJSON,
  ListAutomationSharingSchedulesItemFromJSONTyped,
  ListAutomationSharingSchedulesItemToJSON,
} from '../automation/ListAutomationSharingSchedulesItem.ts';

export interface AutomationSharingScheduleResponse {
  data: ListAutomationSharingSchedulesItem;
}

export function AutomationSharingScheduleResponseFromJSON(json: any): AutomationSharingScheduleResponse {
  return AutomationSharingScheduleResponseFromJSONTyped(json, false);
}

export function AutomationSharingScheduleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): AutomationSharingScheduleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListAutomationSharingSchedulesItemFromJSON(json['data']),
  };
}

export function AutomationSharingScheduleResponseToJSON(value?: AutomationSharingScheduleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListAutomationSharingSchedulesItemToJSON(value.data),
  };
}

