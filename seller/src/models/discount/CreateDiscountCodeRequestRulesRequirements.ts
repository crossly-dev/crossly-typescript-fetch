export interface CreateDiscountCodeRequestRulesRequirements {
	minSubtotalCents?: number;
	minItemCount?: number;
	firstOrderOnly?: boolean;
	returningOnly?: boolean;
	mustFollowStore?: boolean;
	/** A loyalty tier id: the buyer's tier must be this one or above. */
	loyaltyTierMinId?: string | null;
	verifiedTradeBuyer?: boolean;
	channel?: CreateDiscountCodeRequestRulesRequirementsChannelEnum;
	/** A store segment id (Hub → Marketing → Audiences): only people in that segment may use the code. */
	segmentId?: string | null;
}
export enum CreateDiscountCodeRequestRulesRequirementsChannelEnum {
	Retail = 'retail',
	Any = 'any',
	Wholesale = 'wholesale'
}
export function CreateDiscountCodeRequestRulesRequirementsFromJSON(json: any): CreateDiscountCodeRequestRulesRequirements {
	return CreateDiscountCodeRequestRulesRequirementsFromJSONTyped(json, false);
}
export function CreateDiscountCodeRequestRulesRequirementsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeRequestRulesRequirements {
	if (json == null) return json;
	return {
		'minSubtotalCents': json['minSubtotalCents'] ?? undefined,
		'minItemCount': json['minItemCount'] ?? undefined,
		'firstOrderOnly': json['firstOrderOnly'] ?? undefined,
		'returningOnly': json['returningOnly'] ?? undefined,
		'mustFollowStore': json['mustFollowStore'] ?? undefined,
		'loyaltyTierMinId': json['loyaltyTierMinId'] ?? undefined,
		'verifiedTradeBuyer': json['verifiedTradeBuyer'] ?? undefined,
		'channel': json['channel'] ?? undefined,
		'segmentId': json['segmentId'] ?? undefined,
	};
}
export function CreateDiscountCodeRequestRulesRequirementsToJSON(value?: CreateDiscountCodeRequestRulesRequirements | null): any {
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
