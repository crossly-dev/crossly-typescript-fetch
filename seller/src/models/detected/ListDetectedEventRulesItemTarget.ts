import { exists, mapValues } from '../../runtime.ts';
export interface ListDetectedEventRulesItemTarget {
  pick: string;
  margin?: number;
}

export function ListDetectedEventRulesItemTargetFromJSON(json: any): ListDetectedEventRulesItemTarget {
  return ListDetectedEventRulesItemTargetFromJSONTyped(json, false);
}

export function ListDetectedEventRulesItemTargetFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventRulesItemTarget {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pick': json['pick'],
    'margin': !exists(json, 'margin') ? undefined : json['margin'],
  };
}

export function ListDetectedEventRulesItemTargetToJSON(value?: ListDetectedEventRulesItemTarget | null): any {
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

