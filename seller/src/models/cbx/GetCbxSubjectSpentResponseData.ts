import { exists, mapValues } from '../../runtime.ts';
export interface GetCbxSubjectSpentResponseData {
  spentBaseUnits: string;
}

export function GetCbxSubjectSpentResponseDataFromJSON(json: any): GetCbxSubjectSpentResponseData {
  return GetCbxSubjectSpentResponseDataFromJSONTyped(json, false);
}

export function GetCbxSubjectSpentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectSpentResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spentBaseUnits': json['spentBaseUnits'],
  };
}

export function GetCbxSubjectSpentResponseDataToJSON(value?: GetCbxSubjectSpentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spentBaseUnits': value.spentBaseUnits,
  };
}

