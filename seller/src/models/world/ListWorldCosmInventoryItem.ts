export interface ListWorldCosmInventoryItem {
	acquiredAt: string;
	ownershipId: string;
	cosmeticId: string;
	sku: string;
	name: string;
	slot: string;
	tier: string;
	acquiredVia: string;
	bound: boolean;
	editionNumber?: number | null;
	fusable: boolean;
	previewImageUrl?: string | null;
	unlocksKey?: string | null;
	unlocksValue?: string | null;
}
export function ListWorldCosmInventoryItemFromJSON(json: any): ListWorldCosmInventoryItem {
	return ListWorldCosmInventoryItemFromJSONTyped(json, false);
}
export function ListWorldCosmInventoryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldCosmInventoryItem {
	if (json == null) return json;
	return {
		'acquiredAt': json['acquiredAt'],
		'ownershipId': json['ownershipId'],
		'cosmeticId': json['cosmeticId'],
		'sku': json['sku'],
		'name': json['name'],
		'slot': json['slot'],
		'tier': json['tier'],
		'acquiredVia': json['acquiredVia'],
		'bound': json['bound'],
		'editionNumber': json['editionNumber'] ?? undefined,
		'fusable': json['fusable'],
		'previewImageUrl': json['previewImageUrl'] ?? undefined,
		'unlocksKey': json['unlocksKey'] ?? undefined,
		'unlocksValue': json['unlocksValue'] ?? undefined,
	};
}
export function ListWorldCosmInventoryItemToJSON(value?: ListWorldCosmInventoryItem | null): any {
	if (value == null) return value;
	return {
		'acquiredAt': value.acquiredAt,
		'ownershipId': value.ownershipId,
		'cosmeticId': value.cosmeticId,
		'sku': value.sku,
		'name': value.name,
		'slot': value.slot,
		'tier': value.tier,
		'acquiredVia': value.acquiredVia,
		'bound': value.bound,
		'editionNumber': value.editionNumber,
		'fusable': value.fusable,
		'previewImageUrl': value.previewImageUrl,
		'unlocksKey': value.unlocksKey,
		'unlocksValue': value.unlocksValue,
	};
}
