import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxCreditRefreshResponseData {
  creditLineId: string;
  earnedLimitCents: number;
  stakeBonusCents: number;
  totalLimitCents: number;
  rateBps: number;
  termDays: number;
  status: string;
}

export function CreateCbxCreditRefreshResponseDataFromJSON(json: any): CreateCbxCreditRefreshResponseData {
  return CreateCbxCreditRefreshResponseDataFromJSONTyped(json, false);
}

export function CreateCbxCreditRefreshResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditRefreshResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'creditLineId': json['creditLineId'],
    'earnedLimitCents': json['earnedLimitCents'],
    'stakeBonusCents': json['stakeBonusCents'],
    'totalLimitCents': json['totalLimitCents'],
    'rateBps': json['rateBps'],
    'termDays': json['termDays'],
    'status': json['status'],
  };
}

export function CreateCbxCreditRefreshResponseDataToJSON(value?: CreateCbxCreditRefreshResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'creditLineId': value.creditLineId,
    'earnedLimitCents': value.earnedLimitCents,
    'stakeBonusCents': value.stakeBonusCents,
    'totalLimitCents': value.totalLimitCents,
    'rateBps': value.rateBps,
    'termDays': value.termDays,
    'status': value.status,
  };
}

