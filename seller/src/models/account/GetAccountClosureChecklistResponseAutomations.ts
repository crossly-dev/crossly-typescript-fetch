import { exists, mapValues } from '../../runtime.ts';
export interface GetAccountClosureChecklistResponseAutomations {
  rules: number;
  workflows: number;
  scheduledPublishes: number;
}

export function GetAccountClosureChecklistResponseAutomationsFromJSON(json: any): GetAccountClosureChecklistResponseAutomations {
  return GetAccountClosureChecklistResponseAutomationsFromJSONTyped(json, false);
}

export function GetAccountClosureChecklistResponseAutomationsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountClosureChecklistResponseAutomations {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rules': json['rules'],
    'workflows': json['workflows'],
    'scheduledPublishes': json['scheduledPublishes'],
  };
}

export function GetAccountClosureChecklistResponseAutomationsToJSON(value?: GetAccountClosureChecklistResponseAutomations | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rules': value.rules,
    'workflows': value.workflows,
    'scheduledPublishes': value.scheduledPublishes,
  };
}

