export interface ListCosmCosmeticsItem {
	id: string;
	sku: string;
	name: string;
	description?: string | null;
	slot: string;
	tier: string;
	priceCents?: number | null;
	priceBaseUnits?: string | null;
	minStakeTenureDays?: number | null;
	maxSupply?: number | null;
	mintedCount: number;
	fusable: boolean;
	previewImageUrl?: string | null;
	unlocksKey?: string | null;
	unlocksValue?: string | null;
}
export function ListCosmCosmeticsItemFromJSON(json: any): ListCosmCosmeticsItem {
	return ListCosmCosmeticsItemFromJSONTyped(json, false);
}
export function ListCosmCosmeticsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCosmCosmeticsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'sku': json['sku'],
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'slot': json['slot'],
		'tier': json['tier'],
		'priceCents': json['priceCents'] ?? undefined,
		'priceBaseUnits': json['priceBaseUnits'] ?? undefined,
		'minStakeTenureDays': json['minStakeTenureDays'] ?? undefined,
		'maxSupply': json['maxSupply'] ?? undefined,
		'mintedCount': json['mintedCount'],
		'fusable': json['fusable'],
		'previewImageUrl': json['previewImageUrl'] ?? undefined,
		'unlocksKey': json['unlocksKey'] ?? undefined,
		'unlocksValue': json['unlocksValue'] ?? undefined,
	};
}
export function ListCosmCosmeticsItemToJSON(value?: ListCosmCosmeticsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'sku': value.sku,
		'name': value.name,
		'description': value.description,
		'slot': value.slot,
		'tier': value.tier,
		'priceCents': value.priceCents,
		'priceBaseUnits': value.priceBaseUnits,
		'minStakeTenureDays': value.minStakeTenureDays,
		'maxSupply': value.maxSupply,
		'mintedCount': value.mintedCount,
		'fusable': value.fusable,
		'previewImageUrl': value.previewImageUrl,
		'unlocksKey': value.unlocksKey,
		'unlocksValue': value.unlocksValue,
	};
}
