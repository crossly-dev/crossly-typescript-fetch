import { exists, mapValues } from '../../runtime.ts';
export interface UpdateFundingMemberRequest {
  limitCents: number;
  period?: UpdateFundingMemberRequestPeriodEnum;
}

export enum UpdateFundingMemberRequestPeriodEnum {
  Month = 'month',
  Draw = 'draw'
}

export function UpdateFundingMemberRequestFromJSON(json: any): UpdateFundingMemberRequest {
  return UpdateFundingMemberRequestFromJSONTyped(json, false);
}

export function UpdateFundingMemberRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingMemberRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'limitCents': json['limitCents'],
    'period': !exists(json, 'period') ? undefined : json['period'],
  };
}

export function UpdateFundingMemberRequestToJSON(value?: UpdateFundingMemberRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'limitCents': value.limitCents,
    'period': value.period,
  };
}

