import { exists, mapValues } from '../../runtime.ts';
import {
  GetAutomationActivityOutcomeResponseData,
  GetAutomationActivityOutcomeResponseDataFromJSON,
  GetAutomationActivityOutcomeResponseDataFromJSONTyped,
  GetAutomationActivityOutcomeResponseDataToJSON,
} from './GetAutomationActivityOutcomeResponseData.ts';

export interface GetAutomationActivityOutcomeResponse {
  data: GetAutomationActivityOutcomeResponseData;
}

export function GetAutomationActivityOutcomeResponseFromJSON(json: any): GetAutomationActivityOutcomeResponse {
  return GetAutomationActivityOutcomeResponseFromJSONTyped(json, false);
}

export function GetAutomationActivityOutcomeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityOutcomeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAutomationActivityOutcomeResponseDataFromJSON(json['data']),
  };
}

export function GetAutomationActivityOutcomeResponseToJSON(value?: GetAutomationActivityOutcomeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAutomationActivityOutcomeResponseDataToJSON(value.data),
  };
}

