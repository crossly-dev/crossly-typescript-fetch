import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxSubjectSpendPlanRequest {
  baseUnits: any | null;
  excludeConnected?: boolean;
}

export function CreateCbxSubjectSpendPlanRequestFromJSON(json: any): CreateCbxSubjectSpendPlanRequest {
  return CreateCbxSubjectSpendPlanRequestFromJSONTyped(json, false);
}

export function CreateCbxSubjectSpendPlanRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectSpendPlanRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'baseUnits': json['baseUnits'],
    'excludeConnected': !exists(json, 'excludeConnected') ? undefined : json['excludeConnected'],
  };
}

export function CreateCbxSubjectSpendPlanRequestToJSON(value?: CreateCbxSubjectSpendPlanRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'baseUnits': value.baseUnits,
    'excludeConnected': value.excludeConnected,
  };
}

