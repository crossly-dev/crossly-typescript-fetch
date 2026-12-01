import { exists, mapValues } from '../../runtime.ts';
import {
  GetLoyaltyProgramResponseDataEarnRules,
  GetLoyaltyProgramResponseDataEarnRulesFromJSON,
  GetLoyaltyProgramResponseDataEarnRulesFromJSONTyped,
  GetLoyaltyProgramResponseDataEarnRulesToJSON,
} from './GetLoyaltyProgramResponseDataEarnRules.ts';
import {
  GetLoyaltyProgramResponseDataPaidMembership,
  GetLoyaltyProgramResponseDataPaidMembershipFromJSON,
  GetLoyaltyProgramResponseDataPaidMembershipFromJSONTyped,
  GetLoyaltyProgramResponseDataPaidMembershipToJSON,
} from './GetLoyaltyProgramResponseDataPaidMembership.ts';
import {
  GetLoyaltyProgramResponseDataRewards,
  GetLoyaltyProgramResponseDataRewardsFromJSON,
  GetLoyaltyProgramResponseDataRewardsFromJSONTyped,
  GetLoyaltyProgramResponseDataRewardsToJSON,
} from './GetLoyaltyProgramResponseDataRewards.ts';
import {
  GetLoyaltyProgramResponseDataTiers,
  GetLoyaltyProgramResponseDataTiersFromJSON,
  GetLoyaltyProgramResponseDataTiersFromJSONTyped,
  GetLoyaltyProgramResponseDataTiersToJSON,
} from './GetLoyaltyProgramResponseDataTiers.ts';

export interface GetLoyaltyProgramResponseData {
  id: string;
  name: string;
  description?: string | null;
  active: boolean;
  qualification: GetLoyaltyProgramResponseDataQualificationEnum;
  window: string;
  pointsPerDollar: number;
  joinMode: string;
  downgrade: string;
  graceDays: number;
  paidMembership: GetLoyaltyProgramResponseDataPaidMembership;
  earnRules: GetLoyaltyProgramResponseDataEarnRules;
  /**
   * E3: the rewards shelf (edited on its own page, saved by ./rewards.ts).
   */
  rewards: Array<GetLoyaltyProgramResponseDataRewards>;
  evaluatedAt?: string | null;
  memberCount: number;
  tiers: Array<GetLoyaltyProgramResponseDataTiers>;
}

export enum GetLoyaltyProgramResponseDataQualificationEnum {
  Orders = 'orders',
  Points = 'points',
  Spend = 'spend'
}

export function GetLoyaltyProgramResponseDataFromJSON(json: any): GetLoyaltyProgramResponseData {
  return GetLoyaltyProgramResponseDataFromJSONTyped(json, false);
}

export function GetLoyaltyProgramResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'active': json['active'],
    'qualification': json['qualification'],
    'window': json['window'],
    'pointsPerDollar': json['pointsPerDollar'],
    'joinMode': json['joinMode'],
    'downgrade': json['downgrade'],
    'graceDays': json['graceDays'],
    'paidMembership': GetLoyaltyProgramResponseDataPaidMembershipFromJSON(json['paidMembership']),
    'earnRules': GetLoyaltyProgramResponseDataEarnRulesFromJSON(json['earnRules']),
    'rewards': ((json['rewards'] as Array<any>).map(GetLoyaltyProgramResponseDataRewardsFromJSON)),
    'evaluatedAt': !exists(json, 'evaluatedAt') ? undefined : json['evaluatedAt'],
    'memberCount': json['memberCount'],
    'tiers': ((json['tiers'] as Array<any>).map(GetLoyaltyProgramResponseDataTiersFromJSON)),
  };
}

export function GetLoyaltyProgramResponseDataToJSON(value?: GetLoyaltyProgramResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'description': value.description,
    'active': value.active,
    'qualification': value.qualification,
    'window': value.window,
    'pointsPerDollar': value.pointsPerDollar,
    'joinMode': value.joinMode,
    'downgrade': value.downgrade,
    'graceDays': value.graceDays,
    'paidMembership': GetLoyaltyProgramResponseDataPaidMembershipToJSON(value.paidMembership),
    'earnRules': GetLoyaltyProgramResponseDataEarnRulesToJSON(value.earnRules),
    'rewards': ((value.rewards as Array<any>).map(GetLoyaltyProgramResponseDataRewardsToJSON)),
    'evaluatedAt': value.evaluatedAt,
    'memberCount': value.memberCount,
    'tiers': ((value.tiers as Array<any>).map(GetLoyaltyProgramResponseDataTiersToJSON)),
  };
}

