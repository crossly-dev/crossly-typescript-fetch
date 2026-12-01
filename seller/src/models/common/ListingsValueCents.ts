export interface ListingsValueCents {
	listings: number;
	valueCents: number;
}
export function ListingsValueCentsFromJSON(json: any): ListingsValueCents {
	return ListingsValueCentsFromJSONTyped(json, false);
}
export function ListingsValueCentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListingsValueCents {
	if (json == null) return json;
	return {
		'listings': json['listings'],
		'valueCents': json['valueCents'],
	};
}
export function ListingsValueCentsToJSON(value?: ListingsValueCents | null): any {
	if (value == null) return value;
	return {
		'listings': value.listings,
		'valueCents': value.valueCents,
	};
}
