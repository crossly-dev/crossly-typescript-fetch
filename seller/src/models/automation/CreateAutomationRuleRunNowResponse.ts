import { exists, mapValues } from '../../runtime.ts';
export interface CreateAutomationRuleRunNowResponse {
  success: boolean;
  jobId: string;
}

export function CreateAutomationRuleRunNowResponseFromJSON(json: any): CreateAutomationRuleRunNowResponse {
  return CreateAutomationRuleRunNowResponseFromJSONTyped(json, false);
}

export function CreateAutomationRuleRunNowResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationRuleRunNowResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'success': json['success'],
    'jobId': json['jobId'],
  };
}

export function CreateAutomationRuleRunNowResponseToJSON(value?: CreateAutomationRuleRunNowResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'success': value.success,
    'jobId': value.jobId,
  };
}

