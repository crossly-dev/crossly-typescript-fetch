export interface UpdateLoyaltyClubRequestTiers {
	name: string;
	minSpendCents: number;
	discountBps: number;
	id?: string | null;
	perks?: string | null;
}
export function UpdateLoyaltyClubRequestTiersFromJSON(json: any): UpdateLoyaltyClubRequestTiers {
	return UpdateLoyaltyClubRequestTiersFromJSONTyped(json, false);
}
export function UpdateLoyaltyClubRequestTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLoyaltyClubRequestTiers {
	if (json == null) return json;
	return {
		'name': json['name'],
		'minSpendCents': json['minSpendCents'],
		'discountBps': json['discountBps'],
		'id': json['id'] ?? undefined,
		'perks': json['perks'] ?? undefined,
	};
}
export function UpdateLoyaltyClubRequestTiersToJSON(value?: UpdateLoyaltyClubRequestTiers | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'minSpendCents': value.minSpendCents,
		'discountBps': value.discountBps,
		'id': value.id,
		'perks': value.perks,
	};
}
