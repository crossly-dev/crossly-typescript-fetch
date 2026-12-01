import { exists, mapValues } from '../../runtime.ts';
export interface CreateCosmWithdrawalRequest {
  subjectId: string;
  baseUnits: string;
  externalId: string;
}

export function CreateCosmWithdrawalRequestFromJSON(json: any): CreateCosmWithdrawalRequest {
  return CreateCosmWithdrawalRequestFromJSONTyped(json, false);
}

export function CreateCosmWithdrawalRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmWithdrawalRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'baseUnits': json['baseUnits'],
    'externalId': json['externalId'],
  };
}

export function CreateCosmWithdrawalRequestToJSON(value?: CreateCosmWithdrawalRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'baseUnits': value.baseUnits,
    'externalId': value.externalId,
  };
}

