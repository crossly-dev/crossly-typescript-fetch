import { exists, mapValues } from '../../runtime.ts';
export interface DeleteFundingMemberResponseDataMembers {
  id: string;
  memberUserId: string;
  limitCents: number;
  period: DeleteFundingMemberResponseDataMembersPeriodEnum;
  updatedAt: string;
}

export enum DeleteFundingMemberResponseDataMembersPeriodEnum {
  Month = 'month',
  Draw = 'draw'
}

export function DeleteFundingMemberResponseDataMembersFromJSON(json: any): DeleteFundingMemberResponseDataMembers {
  return DeleteFundingMemberResponseDataMembersFromJSONTyped(json, false);
}

export function DeleteFundingMemberResponseDataMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteFundingMemberResponseDataMembers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'memberUserId': json['memberUserId'],
    'limitCents': json['limitCents'],
    'period': json['period'],
    'updatedAt': json['updatedAt'],
  };
}

export function DeleteFundingMemberResponseDataMembersToJSON(value?: DeleteFundingMemberResponseDataMembers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'memberUserId': value.memberUserId,
    'limitCents': value.limitCents,
    'period': value.period,
    'updatedAt': value.updatedAt,
  };
}

