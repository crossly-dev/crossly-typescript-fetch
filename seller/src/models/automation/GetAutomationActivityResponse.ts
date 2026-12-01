import { exists, mapValues } from '../../runtime.ts';
import {
  GetAutomationActivityResponseData,
  GetAutomationActivityResponseDataFromJSON,
  GetAutomationActivityResponseDataFromJSONTyped,
  GetAutomationActivityResponseDataToJSON,
} from './GetAutomationActivityResponseData.ts';

export interface GetAutomationActivityResponse {
  data: GetAutomationActivityResponseData;
}

export function GetAutomationActivityResponseFromJSON(json: any): GetAutomationActivityResponse {
  return GetAutomationActivityResponseFromJSONTyped(json, false);
}

export function GetAutomationActivityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAutomationActivityResponseDataFromJSON(json['data']),
  };
}

export function GetAutomationActivityResponseToJSON(value?: GetAutomationActivityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAutomationActivityResponseDataToJSON(value.data),
  };
}

