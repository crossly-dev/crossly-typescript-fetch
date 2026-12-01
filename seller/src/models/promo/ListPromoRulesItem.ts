import { ListPromoRulesItemConditions, ListPromoRulesItemConditionsFromJSON, ListPromoRulesItemConditionsToJSON } from './ListPromoRulesItemConditions.ts';
import { ListPromoRulesItemReward, ListPromoRulesItemRewardFromJSON, ListPromoRulesItemRewardToJSON } from './ListPromoRulesItemReward.ts';
export interface ListPromoRulesItem {
	storefrontId?: string | null;
	/** 'store_bundle_discount' for the rule that mirrors the store's bundle % (see the module note), else null. */
	source?: string | null;
	createdAt: string;
	updatedAt: string;
	id: string;
	name: string;
	kind: ListPromoRulesItemKindEnum;
	conditions: ListPromoRulesItemConditions;
	reward: ListPromoRulesItemReward;
	startsAt?: string | null;
	endsAt?: string | null;
	stackable: boolean;
	priority: number;
	status: ListPromoRulesItemStatusEnum;
}
export enum ListPromoRulesItemKindEnum {
	TieredBundle = 'tiered_bundle',
	Bogo = 'bogo',
	FreeGift = 'free_gift',
	SpendThreshold = 'spend_threshold',
	FreeShippingThreshold = 'free_shipping_threshold'
}/**
*/
export enum ListPromoRulesItemStatusEnum {
	Active = 'active',
	Paused = 'paused',
	Archived = 'archived'
}
export function ListPromoRulesItemFromJSON(json: any): ListPromoRulesItem {
	return ListPromoRulesItemFromJSONTyped(json, false);
}
export function ListPromoRulesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListPromoRulesItem {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'] ?? undefined,
		'source': json['source'] ?? undefined,
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'id': json['id'],
		'name': json['name'],
		'kind': json['kind'],
		'conditions': ListPromoRulesItemConditionsFromJSON(json['conditions']),
		'reward': ListPromoRulesItemRewardFromJSON(json['reward']),
		'startsAt': json['startsAt'] ?? undefined,
		'endsAt': json['endsAt'] ?? undefined,
		'stackable': json['stackable'],
		'priority': json['priority'],
		'status': json['status'],
	};
}
export function ListPromoRulesItemToJSON(value?: ListPromoRulesItem | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
		'source': value.source,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'id': value.id,
		'name': value.name,
		'kind': value.kind,
		'conditions': ListPromoRulesItemConditionsToJSON(value.conditions),
		'reward': ListPromoRulesItemRewardToJSON(value.reward),
		'startsAt': value.startsAt,
		'endsAt': value.endsAt,
		'stackable': value.stackable,
		'priority': value.priority,
		'status': value.status,
	};
}
