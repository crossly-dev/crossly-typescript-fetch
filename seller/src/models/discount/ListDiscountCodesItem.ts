import { ListDiscountCodesItemRules, ListDiscountCodesItemRulesFromJSON, ListDiscountCodesItemRulesToJSON } from './ListDiscountCodesItemRules.ts';
import { ListDiscountCodesItemUsage, ListDiscountCodesItemUsageFromJSON, ListDiscountCodesItemUsageToJSON } from './ListDiscountCodesItemUsage.ts';
export interface ListDiscountCodesItem {
	id: string;
	code: string;
	name?: string | null;
	kind: ListDiscountCodesItemKindEnum;
	status: ListDiscountCodesItemStatusEnum;
	rules: ListDiscountCodesItemRules;
	usage: ListDiscountCodesItemUsage;
	generatedCount: number;
	createdAt: string;
	updatedAt: string;
	discountType: ListDiscountCodesItemDiscountTypeEnum;
	percentOffBps?: number | null;
	fixedOffCents?: number | null;
	minOrderCents: number;
	redemptionCount: number;
	maxRedemptions?: number | null;
	expiresAt?: string | null;
	active: boolean;
}
export enum ListDiscountCodesItemKindEnum {
	Fixed = 'fixed',
	Percent = 'percent',
	FreeShipping = 'free_shipping',
	Bxgy = 'bxgy',
	SpendTiers = 'spend_tiers',
	FixedPriceSet = 'fixed_price_set'
}/**
*/
export enum ListDiscountCodesItemStatusEnum {
	Active = 'active',
	Expired = 'expired',
	Paused = 'paused',
	Archived = 'archived',
	Scheduled = 'scheduled',
	Exhausted = 'exhausted'
}/**
*/
export enum ListDiscountCodesItemDiscountTypeEnum {
	Fixed = 'fixed',
	Percent = 'percent'
}
export function ListDiscountCodesItemFromJSON(json: any): ListDiscountCodesItem {
	return ListDiscountCodesItemFromJSONTyped(json, false);
}
export function ListDiscountCodesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'code': json['code'],
		'name': json['name'] ?? undefined,
		'kind': json['kind'],
		'status': json['status'],
		'rules': ListDiscountCodesItemRulesFromJSON(json['rules']),
		'usage': ListDiscountCodesItemUsageFromJSON(json['usage']),
		'generatedCount': json['generatedCount'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'discountType': json['discountType'],
		'percentOffBps': json['percentOffBps'] ?? undefined,
		'fixedOffCents': json['fixedOffCents'] ?? undefined,
		'minOrderCents': json['minOrderCents'],
		'redemptionCount': json['redemptionCount'],
		'maxRedemptions': json['maxRedemptions'] ?? undefined,
		'expiresAt': json['expiresAt'] ?? undefined,
		'active': json['active'],
	};
}
export function ListDiscountCodesItemToJSON(value?: ListDiscountCodesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'code': value.code,
		'name': value.name,
		'kind': value.kind,
		'status': value.status,
		'rules': ListDiscountCodesItemRulesToJSON(value.rules),
		'usage': ListDiscountCodesItemUsageToJSON(value.usage),
		'generatedCount': value.generatedCount,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'discountType': value.discountType,
		'percentOffBps': value.percentOffBps,
		'fixedOffCents': value.fixedOffCents,
		'minOrderCents': value.minOrderCents,
		'redemptionCount': value.redemptionCount,
		'maxRedemptions': value.maxRedemptions,
		'expiresAt': value.expiresAt,
		'active': value.active,
	};
}
