export interface GetLoyaltyProgramResponseDataTiers {
	id: string;
	name: string;
	description?: string | null;
	color: string;
	badge: string;
	minSpendCents: number;
	minOrders: number;
	minPoints: number;
	perks: Array<any>;
	sort: number;
}
export function GetLoyaltyProgramResponseDataTiersFromJSON(json: any): GetLoyaltyProgramResponseDataTiers {
	return GetLoyaltyProgramResponseDataTiersFromJSONTyped(json, false);
}
export function GetLoyaltyProgramResponseDataTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramResponseDataTiers {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'color': json['color'],
		'badge': json['badge'],
		'minSpendCents': json['minSpendCents'],
		'minOrders': json['minOrders'],
		'minPoints': json['minPoints'],
		'perks': json['perks'],
		'sort': json['sort'],
	};
}
export function GetLoyaltyProgramResponseDataTiersToJSON(value?: GetLoyaltyProgramResponseDataTiers | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'description': value.description,
		'color': value.color,
		'badge': value.badge,
		'minSpendCents': value.minSpendCents,
		'minOrders': value.minOrders,
		'minPoints': value.minPoints,
		'perks': value.perks,
		'sort': value.sort,
	};
}
