import { exists, mapValues } from '../../runtime.ts';
export interface CreateApprovalDecideResponseDataOneOf2DetectedEventSteps {
  action: string;
  targetLabel: string;
}

export function CreateApprovalDecideResponseDataOneOf2DetectedEventStepsFromJSON(json: any): CreateApprovalDecideResponseDataOneOf2DetectedEventSteps {
  return CreateApprovalDecideResponseDataOneOf2DetectedEventStepsFromJSONTyped(json, false);
}

export function CreateApprovalDecideResponseDataOneOf2DetectedEventStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideResponseDataOneOf2DetectedEventSteps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'targetLabel': json['targetLabel'],
  };
}

export function CreateApprovalDecideResponseDataOneOf2DetectedEventStepsToJSON(value?: CreateApprovalDecideResponseDataOneOf2DetectedEventSteps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'targetLabel': value.targetLabel,
  };
}

