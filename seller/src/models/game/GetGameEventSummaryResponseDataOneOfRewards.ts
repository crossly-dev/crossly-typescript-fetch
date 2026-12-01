export interface GetGameEventSummaryResponseDataOneOfRewards {
	kind: GetGameEventSummaryResponseDataOneOfRewardsKindEnum;
	paid: number;
	failed: number;
}
export enum GetGameEventSummaryResponseDataOneOfRewardsKindEnum {
	WorldItem = 'world_item',
	DiscountCode = 'discount_code',
	Bucks = 'bucks',
	LoyaltyPoints = 'loyalty_points'
}
export function GetGameEventSummaryResponseDataOneOfRewardsFromJSON(json: any): GetGameEventSummaryResponseDataOneOfRewards {
	return GetGameEventSummaryResponseDataOneOfRewardsFromJSONTyped(json, false);
}
export function GetGameEventSummaryResponseDataOneOfRewardsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGameEventSummaryResponseDataOneOfRewards {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'paid': json['paid'],
		'failed': json['failed'],
	};
}
export function GetGameEventSummaryResponseDataOneOfRewardsToJSON(value?: GetGameEventSummaryResponseDataOneOfRewards | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'paid': value.paid,
		'failed': value.failed,
	};
}
