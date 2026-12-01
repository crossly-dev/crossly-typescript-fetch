import { exists, mapValues } from '../../runtime.ts';
export interface GetCbxSubjectBalanceResponseData {
  subjectId: string;
  availableBaseUnits: string;
  pendingCents: number;
}

export function GetCbxSubjectBalanceResponseDataFromJSON(json: any): GetCbxSubjectBalanceResponseData {
  return GetCbxSubjectBalanceResponseDataFromJSONTyped(json, false);
}

export function GetCbxSubjectBalanceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectBalanceResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'subjectId': json['subjectId'],
    'availableBaseUnits': json['availableBaseUnits'],
    'pendingCents': json['pendingCents'],
  };
}

export function GetCbxSubjectBalanceResponseDataToJSON(value?: GetCbxSubjectBalanceResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'subjectId': value.subjectId,
    'availableBaseUnits': value.availableBaseUnits,
    'pendingCents': value.pendingCents,
  };
}

