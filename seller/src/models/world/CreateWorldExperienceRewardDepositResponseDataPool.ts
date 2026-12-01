import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceRewardDepositResponseDataPool {
  experienceId: string;
  status: CreateWorldExperienceRewardDepositResponseDataPoolStatusEnum;
  balanceCents: number;
  owedCents: number;
  depositedCents: number;
  grantedCents: number;
  refundedCents: number;
  dailyCapCents: number;
  playerDailyCents: number;
  playerDailyGrants: number;
  closedAt?: string | null;
}

export enum CreateWorldExperienceRewardDepositResponseDataPoolStatusEnum {
  Active = 'active',
  Closed = 'closed'
}

export function CreateWorldExperienceRewardDepositResponseDataPoolFromJSON(json: any): CreateWorldExperienceRewardDepositResponseDataPool {
  return CreateWorldExperienceRewardDepositResponseDataPoolFromJSONTyped(json, false);
}

export function CreateWorldExperienceRewardDepositResponseDataPoolFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceRewardDepositResponseDataPool {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experienceId': json['experienceId'],
    'status': json['status'],
    'balanceCents': json['balanceCents'],
    'owedCents': json['owedCents'],
    'depositedCents': json['depositedCents'],
    'grantedCents': json['grantedCents'],
    'refundedCents': json['refundedCents'],
    'dailyCapCents': json['dailyCapCents'],
    'playerDailyCents': json['playerDailyCents'],
    'playerDailyGrants': json['playerDailyGrants'],
    'closedAt': !exists(json, 'closedAt') ? undefined : json['closedAt'],
  };
}

export function CreateWorldExperienceRewardDepositResponseDataPoolToJSON(value?: CreateWorldExperienceRewardDepositResponseDataPool | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experienceId': value.experienceId,
    'status': value.status,
    'balanceCents': value.balanceCents,
    'owedCents': value.owedCents,
    'depositedCents': value.depositedCents,
    'grantedCents': value.grantedCents,
    'refundedCents': value.refundedCents,
    'dailyCapCents': value.dailyCapCents,
    'playerDailyCents': value.playerDailyCents,
    'playerDailyGrants': value.playerDailyGrants,
    'closedAt': value.closedAt,
  };
}

