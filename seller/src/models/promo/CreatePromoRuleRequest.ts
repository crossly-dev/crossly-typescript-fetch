import { exists } from '../../runtime.ts';
import { CreatePromoRuleRequestConditions, CreatePromoRuleRequestConditionsFromJSON, CreatePromoRuleRequestConditionsToJSON } from './CreatePromoRuleRequestConditions.ts';
import { CreatePromoRuleRequestReward, CreatePromoRuleRequestRewardFromJSON, CreatePromoRuleRequestRewardToJSON } from './CreatePromoRuleRequestReward.ts';
export interface CreatePromoRuleRequest {
	name: string;
	kind: CreatePromoRuleRequestKindEnum;
	reward: CreatePromoRuleRequestReward;
	conditions?: CreatePromoRuleRequestConditions;
	startsAt?: string | null;
	endsAt?: string | null;
	/** Combines with the store's other stackable rules and with discount codes. */
	stackable?: boolean;
	/** Lower runs first among stackable rules, and wins a tie between non-stackable ones (0..100). */
	priority?: number;
	status?: CreatePromoRuleRequestStatusEnum;
}
export enum CreatePromoRuleRequestKindEnum {
	TieredBundle = 'tiered_bundle',
	Bogo = 'bogo',
	FreeGift = 'free_gift',
	SpendThreshold = 'spend_threshold',
	FreeShippingThreshold = 'free_shipping_threshold'
}/**
*/
export enum CreatePromoRuleRequestStatusEnum {
	Active = 'active',
	Paused = 'paused',
	Archived = 'archived'
}
export function CreatePromoRuleRequestFromJSON(json: any): CreatePromoRuleRequest {
	return CreatePromoRuleRequestFromJSONTyped(json, false);
}
export function CreatePromoRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRuleRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'kind': json['kind'],
		'reward': CreatePromoRuleRequestRewardFromJSON(json['reward']),
		'conditions': !exists(json, 'conditions') ? undefined : CreatePromoRuleRequestConditionsFromJSON(json['conditions']),
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'stackable': json['stackable'] ?? undefined,
		'priority': json['priority'] ?? undefined,
		'status': json['status'] ?? undefined,
	};
}
export function CreatePromoRuleRequestToJSON(value?: CreatePromoRuleRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'kind': value.kind,
		'reward': CreatePromoRuleRequestRewardToJSON(value.reward),
		'conditions': CreatePromoRuleRequestConditionsToJSON(value.conditions),
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'stackable': value.stackable,
		'priority': value.priority,
		'status': value.status,
	};
}
