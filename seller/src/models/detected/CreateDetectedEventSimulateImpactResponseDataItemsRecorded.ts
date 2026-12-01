import { exists, mapValues } from '../../runtime.ts';
/**
 * What the engine decided when it happened.
 */
export interface CreateDetectedEventSimulateImpactResponseDataItemsRecorded {
  ruleId?: string | null;
  status: string;
}

export function CreateDetectedEventSimulateImpactResponseDataItemsRecordedFromJSON(json: any): CreateDetectedEventSimulateImpactResponseDataItemsRecorded {
  return CreateDetectedEventSimulateImpactResponseDataItemsRecordedFromJSONTyped(json, false);
}

export function CreateDetectedEventSimulateImpactResponseDataItemsRecordedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateImpactResponseDataItemsRecorded {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ruleId': !exists(json, 'ruleId') ? undefined : json['ruleId'],
    'status': json['status'],
  };
}

export function CreateDetectedEventSimulateImpactResponseDataItemsRecordedToJSON(value?: CreateDetectedEventSimulateImpactResponseDataItemsRecorded | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ruleId': value.ruleId,
    'status': value.status,
  };
}

