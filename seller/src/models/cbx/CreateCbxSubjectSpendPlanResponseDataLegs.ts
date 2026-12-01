import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxSubjectSpendPlanResponseDataLegs {
  source: CreateCbxSubjectSpendPlanResponseDataLegsSourceEnum;
  baseUnits: string;
}

export enum CreateCbxSubjectSpendPlanResponseDataLegsSourceEnum {
  Earned = 'earned',
  Connected = 'connected',
  Granted = 'granted'
}

export function CreateCbxSubjectSpendPlanResponseDataLegsFromJSON(json: any): CreateCbxSubjectSpendPlanResponseDataLegs {
  return CreateCbxSubjectSpendPlanResponseDataLegsFromJSONTyped(json, false);
}

export function CreateCbxSubjectSpendPlanResponseDataLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectSpendPlanResponseDataLegs {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
    'baseUnits': json['baseUnits'],
  };
}

export function CreateCbxSubjectSpendPlanResponseDataLegsToJSON(value?: CreateCbxSubjectSpendPlanResponseDataLegs | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'baseUnits': value.baseUnits,
  };
}

