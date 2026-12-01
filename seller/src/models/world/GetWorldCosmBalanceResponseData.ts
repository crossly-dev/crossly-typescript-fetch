import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldCosmBalanceResponseData {
  available: boolean;
  reason?: string | null;
  subjectId?: string | null;
  baseUnits: string;
  decimals: number;
}

export function GetWorldCosmBalanceResponseDataFromJSON(json: any): GetWorldCosmBalanceResponseData {
  return GetWorldCosmBalanceResponseDataFromJSONTyped(json, false);
}

export function GetWorldCosmBalanceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCosmBalanceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'available': json['available'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'subjectId': !exists(json, 'subjectId') ? undefined : json['subjectId'],
    'baseUnits': json['baseUnits'],
    'decimals': json['decimals'],
  };
}

export function GetWorldCosmBalanceResponseDataToJSON(value?: GetWorldCosmBalanceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'available': value.available,
    'reason': value.reason,
    'subjectId': value.subjectId,
    'baseUnits': value.baseUnits,
    'decimals': value.decimals,
  };
}

