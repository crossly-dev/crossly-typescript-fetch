export interface ListWorldAvatarWearablesItem {
	id: string;
	sku: string;
	name: string;
	slot: string;
	priceBaseUnits?: string | null;
	maxSupply?: number | null;
	mintedCount: number;
	active: boolean;
	createdAt: string;
}
export function ListWorldAvatarWearablesItemFromJSON(json: any): ListWorldAvatarWearablesItem {
	return ListWorldAvatarWearablesItemFromJSONTyped(json, false);
}
export function ListWorldAvatarWearablesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldAvatarWearablesItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'sku': json['sku'],
		'name': json['name'],
		'slot': json['slot'],
		'priceBaseUnits': json['priceBaseUnits'] ?? undefined,
		'maxSupply': json['maxSupply'] ?? undefined,
		'mintedCount': json['mintedCount'],
		'active': json['active'],
		'createdAt': json['createdAt'],
	};
}
export function ListWorldAvatarWearablesItemToJSON(value?: ListWorldAvatarWearablesItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'sku': value.sku,
		'name': value.name,
		'slot': value.slot,
		'priceBaseUnits': value.priceBaseUnits,
		'maxSupply': value.maxSupply,
		'mintedCount': value.mintedCount,
		'active': value.active,
		'createdAt': value.createdAt,
	};
}
