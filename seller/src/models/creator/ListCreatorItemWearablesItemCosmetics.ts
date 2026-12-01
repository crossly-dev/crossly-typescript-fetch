export interface ListCreatorItemWearablesItemCosmetics {
	colourway: string;
	cosmeticId: string;
	sku: string;
	active: boolean;
	review?: string | null;
}
export function ListCreatorItemWearablesItemCosmeticsFromJSON(json: any): ListCreatorItemWearablesItemCosmetics {
	return ListCreatorItemWearablesItemCosmeticsFromJSONTyped(json, false);
}
export function ListCreatorItemWearablesItemCosmeticsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorItemWearablesItemCosmetics {
	if (json == null) return json;
	return {
		'colourway': json['colourway'],
		'cosmeticId': json['cosmeticId'],
		'sku': json['sku'],
		'active': json['active'],
		'review': json['review'] ?? undefined,
	};
}
export function ListCreatorItemWearablesItemCosmeticsToJSON(value?: ListCreatorItemWearablesItemCosmetics | null): any {
	if (value == null) return value;
	return {
		'colourway': value.colourway,
		'cosmeticId': value.cosmeticId,
		'sku': value.sku,
		'active': value.active,
		'review': value.review,
	};
}
