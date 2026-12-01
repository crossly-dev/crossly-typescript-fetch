import { ListBillingPlansItemLimits, ListBillingPlansItemLimitsFromJSON, ListBillingPlansItemLimitsToJSON } from './ListBillingPlansItemLimits.ts';
export interface ListBillingPlansItem {
	tier: ListBillingPlansItemTierEnum;
	name: string;
	monthlyUsd: number;
	yearlyUsd: number;
	/** 'stripe' = read from the Price checkout charges; 'catalog' = the PLAN_PRICES fallback. */
	priceSource: ListBillingPlansItemPriceSourceEnum;
	features: Array<string>;
	limits: ListBillingPlansItemLimits;
}
export enum ListBillingPlansItemTierEnum {
	Free = 'free',
	Scale = 'scale',
	Business = 'business',
	Starter = 'starter',
	Pro = 'pro'
}/**
*/
export enum ListBillingPlansItemPriceSourceEnum {
	Stripe = 'stripe',
	Catalog = 'catalog'
}
export function ListBillingPlansItemFromJSON(json: any): ListBillingPlansItem {
	return ListBillingPlansItemFromJSONTyped(json, false);
}
export function ListBillingPlansItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBillingPlansItem {
	if (json == null) return json;
	return {
		'tier': json['tier'],
		'name': json['name'],
		'monthlyUsd': json['monthlyUsd'],
		'yearlyUsd': json['yearlyUsd'],
		'priceSource': json['priceSource'],
		'features': json['features'],
		'limits': ListBillingPlansItemLimitsFromJSON(json['limits']),
	};
}
export function ListBillingPlansItemToJSON(value?: ListBillingPlansItem | null): any {
	if (value == null) return value;
	return {
		'tier': value.tier,
		'name': value.name,
		'monthlyUsd': value.monthlyUsd,
		'yearlyUsd': value.yearlyUsd,
		'priceSource': value.priceSource,
		'features': value.features,
		'limits': ListBillingPlansItemLimitsToJSON(value.limits),
	};
}
