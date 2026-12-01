import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventRuleResponseDataTarget {
  pick: string;
  margin?: number;
}

export function CreateDetectedEventRuleResponseDataTargetFromJSON(json: any): CreateDetectedEventRuleResponseDataTarget {
  return CreateDetectedEventRuleResponseDataTargetFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleResponseDataTargetFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleResponseDataTarget {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pick': json['pick'],
    'margin': !exists(json, 'margin') ? undefined : json['margin'],
  };
}

export function CreateDetectedEventRuleResponseDataTargetToJSON(value?: CreateDetectedEventRuleResponseDataTarget | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pick': value.pick,
    'margin': value.margin,
  };
}

