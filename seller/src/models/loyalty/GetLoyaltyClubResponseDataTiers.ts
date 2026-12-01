export interface GetLoyaltyClubResponseDataTiers {
	id: string;
	name: string;
	minSpendCents: number;
	discountBps: number;
	perks?: string | null;
	members: number;
}
export function GetLoyaltyClubResponseDataTiersFromJSON(json: any): GetLoyaltyClubResponseDataTiers {
	return GetLoyaltyClubResponseDataTiersFromJSONTyped(json, false);
}
export function GetLoyaltyClubResponseDataTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyClubResponseDataTiers {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'minSpendCents': json['minSpendCents'],
		'discountBps': json['discountBps'],
		'perks': json['perks'] ?? undefined,
		'members': json['members'],
	};
}
export function GetLoyaltyClubResponseDataTiersToJSON(value?: GetLoyaltyClubResponseDataTiers | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'minSpendCents': value.minSpendCents,
		'discountBps': value.discountBps,
		'perks': value.perks,
		'members': value.members,
	};
}
