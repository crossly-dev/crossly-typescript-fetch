export interface ListGroupBuysItemTiers {
	minBuyers: number;
	priceCents: number;
}
export function ListGroupBuysItemTiersFromJSON(json: any): ListGroupBuysItemTiers {
	return ListGroupBuysItemTiersFromJSONTyped(json, false);
}
export function ListGroupBuysItemTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListGroupBuysItemTiers {
	if (json == null) return json;
	return {
		'minBuyers': json['minBuyers'],
		'priceCents': json['priceCents'],
	};
}
export function ListGroupBuysItemTiersToJSON(value?: ListGroupBuysItemTiers | null): any {
	if (value == null) return value;
	return {
		'minBuyers': value.minBuyers,
		'priceCents': value.priceCents,
	};
}
