import { exists, mapValues } from '../../runtime.ts';
export interface GetCbxAdCreditResponseData {
  balanceCents: number;
  poolShareBps: number;
}

export function GetCbxAdCreditResponseDataFromJSON(json: any): GetCbxAdCreditResponseData {
  return GetCbxAdCreditResponseDataFromJSONTyped(json, false);
}

export function GetCbxAdCreditResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxAdCreditResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'balanceCents': json['balanceCents'],
    'poolShareBps': json['poolShareBps'],
  };
}

export function GetCbxAdCreditResponseDataToJSON(value?: GetCbxAdCreditResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'balanceCents': value.balanceCents,
    'poolShareBps': value.poolShareBps,
  };
}

