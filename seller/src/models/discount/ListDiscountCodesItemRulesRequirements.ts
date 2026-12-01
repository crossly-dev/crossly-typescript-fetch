export interface ListDiscountCodesItemRulesRequirements {
	minSubtotalCents: number;
	minItemCount: number;
	firstOrderOnly: boolean;
	returningOnly: boolean;
	mustFollowStore: boolean;
	/** A loyalty tier id: the buyer's tier must be this one or above. */
	loyaltyTierMinId?: string | null;
	verifiedTradeBuyer: boolean;
	channel: ListDiscountCodesItemRulesRequirementsChannelEnum;
	/** A store segment id (Hub → Marketing → Audiences): only people in that segment may use the code. */
	segmentId?: string | null;
}
export enum ListDiscountCodesItemRulesRequirementsChannelEnum {
	Retail = 'retail',
	Any = 'any',
	Wholesale = 'wholesale'
}
export function ListDiscountCodesItemRulesRequirementsFromJSON(json: any): ListDiscountCodesItemRulesRequirements {
	return ListDiscountCodesItemRulesRequirementsFromJSONTyped(json, false);
}
export function ListDiscountCodesItemRulesRequirementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDiscountCodesItemRulesRequirements {
	if (json == null) return json;
	return {
		'minSubtotalCents': json['minSubtotalCents'],
		'minItemCount': json['minItemCount'],
		'firstOrderOnly': json['firstOrderOnly'],
		'returningOnly': json['returningOnly'],
		'mustFollowStore': json['mustFollowStore'],
		'loyaltyTierMinId': json['loyaltyTierMinId'] ?? undefined,
		'verifiedTradeBuyer': json['verifiedTradeBuyer'],
		'channel': json['channel'],
		'segmentId': json['segmentId'] ?? undefined,
	};
}
export function ListDiscountCodesItemRulesRequirementsToJSON(value?: ListDiscountCodesItemRulesRequirements | null): any {
	if (value == null) return value;
	return {
		'minSubtotalCents': value.minSubtotalCents,
		'minItemCount': value.minItemCount,
		'firstOrderOnly': value.firstOrderOnly,
		'returningOnly': value.returningOnly,
		'mustFollowStore': value.mustFollowStore,
		'loyaltyTierMinId': value.loyaltyTierMinId,
		'verifiedTradeBuyer': value.verifiedTradeBuyer,
		'channel': value.channel,
		'segmentId': value.segmentId,
	};
}
