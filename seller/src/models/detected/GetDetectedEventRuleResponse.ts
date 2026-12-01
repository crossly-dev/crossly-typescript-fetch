import { exists, mapValues } from '../../runtime.ts';
import {
  GetDetectedEventRuleResponseData,
  GetDetectedEventRuleResponseDataFromJSON,
  GetDetectedEventRuleResponseDataFromJSONTyped,
  GetDetectedEventRuleResponseDataToJSON,
} from './GetDetectedEventRuleResponseData.ts';

export interface GetDetectedEventRuleResponse {
  data: GetDetectedEventRuleResponseData;
}

export function GetDetectedEventRuleResponseFromJSON(json: any): GetDetectedEventRuleResponse {
  return GetDetectedEventRuleResponseFromJSONTyped(json, false);
}

export function GetDetectedEventRuleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDetectedEventRuleResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetDetectedEventRuleResponseDataFromJSON(json['data']),
  };
}

export function GetDetectedEventRuleResponseToJSON(value?: GetDetectedEventRuleResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetDetectedEventRuleResponseDataToJSON(value.data),
  };
}

