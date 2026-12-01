import { exists, mapValues } from '../../runtime.ts';
import {
  AutomationResponseData,
  AutomationResponseDataFromJSON,
  AutomationResponseDataFromJSONTyped,
  AutomationResponseDataToJSON,
} from './AutomationResponseData.ts';

export interface AutomationResponse {
  data: AutomationResponseData;
}

export function AutomationResponseFromJSON(json: any): AutomationResponse {
  return AutomationResponseFromJSONTyped(json, false);
}

export function AutomationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): AutomationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': AutomationResponseDataFromJSON(json['data']),
  };
}

export function AutomationResponseToJSON(value?: AutomationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': AutomationResponseDataToJSON(value.data),
  };
}

