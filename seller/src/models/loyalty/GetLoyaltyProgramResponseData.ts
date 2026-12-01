import { GetLoyaltyProgramResponseDataEarnRules, GetLoyaltyProgramResponseDataEarnRulesFromJSON, GetLoyaltyProgramResponseDataEarnRulesToJSON } from './GetLoyaltyProgramResponseDataEarnRules.ts';
import { GetLoyaltyProgramResponseDataPaidMembership, GetLoyaltyProgramResponseDataPaidMembershipFromJSON, GetLoyaltyProgramResponseDataPaidMembershipToJSON } from './GetLoyaltyProgramResponseDataPaidMembership.ts';
import { GetLoyaltyProgramResponseDataRewards, GetLoyaltyProgramResponseDataRewardsFromJSON, GetLoyaltyProgramResponseDataRewardsToJSON } from './GetLoyaltyProgramResponseDataRewards.ts';
import { GetLoyaltyProgramResponseDataTiers, GetLoyaltyProgramResponseDataTiersFromJSON, GetLoyaltyProgramResponseDataTiersToJSON } from './GetLoyaltyProgramResponseDataTiers.ts';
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
	/** E3: the rewards shelf (edited on its own page, saved by ./rewards.ts). */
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
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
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
		'evaluatedAt': json['evaluatedAt'] ?? undefined,
		'memberCount': json['memberCount'],
		'tiers': ((json['tiers'] as Array<any>).map(GetLoyaltyProgramResponseDataTiersFromJSON)),
	};
}
export function GetLoyaltyProgramResponseDataToJSON(value?: GetLoyaltyProgramResponseData | null): any {
	if (value == null) return value;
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
