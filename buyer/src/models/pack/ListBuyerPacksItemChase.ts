export interface ListBuyerPacksItemChase {
	title?: string | null;
	imageUrl?: string | null;
	valueCents: number;
	tierId: string;
}
export function ListBuyerPacksItemChaseFromJSON(json: any): ListBuyerPacksItemChase {
	return ListBuyerPacksItemChaseFromJSONTyped(json, false);
}
export function ListBuyerPacksItemChaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerPacksItemChase {
	if (json == null) return json;
	return {
		'title': json['title'] ?? undefined,
		'imageUrl': json['imageUrl'] ?? undefined,
		'valueCents': json['valueCents'],
		'tierId': json['tierId'],
	};
}
export function ListBuyerPacksItemChaseToJSON(value?: ListBuyerPacksItemChase | null): any {
	if (value == null) return value;
	return {
		'title': value.title,
		'imageUrl': value.imageUrl,
		'valueCents': value.valueCents,
		'tierId': value.tierId,
	};
}
