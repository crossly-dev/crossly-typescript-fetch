export interface GetBuyerSellerLoyaltyResponseDataMemberStanding {
	spendCents: number;
	orders: number;
	points: number;
	balance?: number | null;
}
export function GetBuyerSellerLoyaltyResponseDataMemberStandingFromJSON(json: any): GetBuyerSellerLoyaltyResponseDataMemberStanding {
	return GetBuyerSellerLoyaltyResponseDataMemberStandingFromJSONTyped(json, false);
}
export function GetBuyerSellerLoyaltyResponseDataMemberStandingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerLoyaltyResponseDataMemberStanding {
	if (json == null) return json;
	return {
		'spendCents': json['spendCents'],
		'orders': json['orders'],
		'points': json['points'],
		'balance': json['balance'] ?? undefined,
	};
}
export function GetBuyerSellerLoyaltyResponseDataMemberStandingToJSON(value?: GetBuyerSellerLoyaltyResponseDataMemberStanding | null): any {
	if (value == null) return value;
	return {
		'spendCents': value.spendCents,
		'orders': value.orders,
		'points': value.points,
		'balance': value.balance,
	};
}
