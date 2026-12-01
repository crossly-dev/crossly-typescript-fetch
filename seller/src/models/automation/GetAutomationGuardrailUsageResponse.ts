import { exists, mapValues } from '../../runtime.ts';
import {
  GetAutomationActivityResponseDataCaps,
  GetAutomationActivityResponseDataCapsFromJSON,
  GetAutomationActivityResponseDataCapsFromJSONTyped,
  GetAutomationActivityResponseDataCapsToJSON,
} from './GetAutomationActivityResponseDataCaps.ts';

export interface GetAutomationGuardrailUsageResponse {
  data: GetAutomationActivityResponseDataCaps;
}

export function GetAutomationGuardrailUsageResponseFromJSON(json: any): GetAutomationGuardrailUsageResponse {
  return GetAutomationGuardrailUsageResponseFromJSONTyped(json, false);
}

export function GetAutomationGuardrailUsageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationGuardrailUsageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetAutomationActivityResponseDataCapsFromJSON(json['data']),
  };
}

export function GetAutomationGuardrailUsageResponseToJSON(value?: GetAutomationGuardrailUsageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetAutomationActivityResponseDataCapsToJSON(value.data),
  };
}

