export interface ListLoyaltyMembersItem {
	buyerUserId: string;
	name: string;
	spendCents: number;
	orders: number;
	tier?: string | null;
	joinedAt: string;
}
export function ListLoyaltyMembersItemFromJSON(json: any): ListLoyaltyMembersItem {
	return ListLoyaltyMembersItemFromJSONTyped(json, false);
}
export function ListLoyaltyMembersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyMembersItem {
	if (json == null) return json;
	return {
		'buyerUserId': json['buyerUserId'],
		'name': json['name'],
		'spendCents': json['spendCents'],
		'orders': json['orders'],
		'tier': json['tier'] ?? undefined,
		'joinedAt': json['joinedAt'],
	};
}
export function ListLoyaltyMembersItemToJSON(value?: ListLoyaltyMembersItem | null): any {
	if (value == null) return value;
	return {
		'buyerUserId': value.buyerUserId,
		'name': value.name,
		'spendCents': value.spendCents,
		'orders': value.orders,
		'tier': value.tier,
		'joinedAt': value.joinedAt,
	};
}
