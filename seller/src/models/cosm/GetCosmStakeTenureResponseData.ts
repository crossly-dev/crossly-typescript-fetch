import { exists, mapValues } from '../../runtime.ts';
export interface GetCosmStakeTenureResponseData {
  tenureDays: number;
}

export function GetCosmStakeTenureResponseDataFromJSON(json: any): GetCosmStakeTenureResponseData {
  return GetCosmStakeTenureResponseDataFromJSONTyped(json, false);
}

export function GetCosmStakeTenureResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmStakeTenureResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tenureDays': json['tenureDays'],
  };
}

export function GetCosmStakeTenureResponseDataToJSON(value?: GetCosmStakeTenureResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tenureDays': value.tenureDays,
  };
}

