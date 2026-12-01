import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventSimulateImpactResponseDataItemsBefore {
  ruleId?: string | null;
  actions: Array<string>;
}

export function CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSON(json: any): CreateDetectedEventSimulateImpactResponseDataItemsBefore {
  return CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSONTyped(json, false);
}

export function CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateImpactResponseDataItemsBefore {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ruleId': !exists(json, 'ruleId') ? undefined : json['ruleId'],
    'actions': json['actions'],
  };
}

export function CreateDetectedEventSimulateImpactResponseDataItemsBeforeToJSON(value?: CreateDetectedEventSimulateImpactResponseDataItemsBefore | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ruleId': value.ruleId,
    'actions': value.actions,
  };
}

