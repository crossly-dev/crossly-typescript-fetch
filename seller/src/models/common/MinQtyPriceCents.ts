export interface MinQtyPriceCents {
	minQty: number;
	priceCents: number;
}
export function MinQtyPriceCentsFromJSON(json: any): MinQtyPriceCents {
	return MinQtyPriceCentsFromJSONTyped(json, false);
}
export function MinQtyPriceCentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): MinQtyPriceCents {
	if (json == null) return json;
	return {
		'minQty': json['minQty'],
		'priceCents': json['priceCents'],
	};
}
export function MinQtyPriceCentsToJSON(value?: MinQtyPriceCents | null): any {
	if (value == null) return value;
	return {
		'minQty': value.minQty,
		'priceCents': value.priceCents,
	};
}
