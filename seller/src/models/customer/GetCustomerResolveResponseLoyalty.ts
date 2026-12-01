export interface GetCustomerResolveResponseLoyalty {
	clubId: string;
	clubName: string;
	tierName?: string | null;
	tierColor?: string | null;
	points: number;
	spendCents: number;
	orders: number;
}
export function GetCustomerResolveResponseLoyaltyFromJSON(json: any): GetCustomerResolveResponseLoyalty {
	return GetCustomerResolveResponseLoyaltyFromJSONTyped(json, false);
}
export function GetCustomerResolveResponseLoyaltyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResolveResponseLoyalty {
	if (json == null) return json;
	return {
		'clubId': json['clubId'],
		'clubName': json['clubName'],
		'tierName': json['tierName'] ?? undefined,
		'tierColor': json['tierColor'] ?? undefined,
		'points': json['points'],
		'spendCents': json['spendCents'],
		'orders': json['orders'],
	};
}
export function GetCustomerResolveResponseLoyaltyToJSON(value?: GetCustomerResolveResponseLoyalty | null): any {
	if (value == null) return value;
	return {
		'clubId': value.clubId,
		'clubName': value.clubName,
		'tierName': value.tierName,
		'tierColor': value.tierColor,
		'points': value.points,
		'spendCents': value.spendCents,
		'orders': value.orders,
	};
}
