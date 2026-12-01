export interface ListWorldDecorMineItem {
	ownershipId: string;
	cosmeticId: string;
	sku: string;
	name: string;
	surface: ListWorldDecorMineItemSurfaceEnum;
	slot: string;
	tier: string;
	acquiredVia: string;
	bound: boolean;
	editionNumber?: number | null;
	maxSupply?: number | null;
	acquiredAt: string;
	previewImageUrl?: string | null;
	tint?: string | null;
	unlocksKey?: string | null;
	unlocksValue?: string | null;
	mintState: ListWorldDecorMineItemMintStateEnum;
	mintAddress?: string | null;
	/** Can be minted now: held, unbound, and the mint service is on. */
	mintable: boolean;
}
export enum ListWorldDecorMineItemSurfaceEnum {
	Home = 'home',
	Shop = 'shop',
	Street = 'street',
	Avatar = 'avatar',
	Stall = 'stall'
}/**
*/
export enum ListWorldDecorMineItemMintStateEnum {
	Held = 'held',
	Minting = 'minting',
	Minted = 'minted'
}
export function ListWorldDecorMineItemFromJSON(json: any): ListWorldDecorMineItem {
	return ListWorldDecorMineItemFromJSONTyped(json, false);
}
export function ListWorldDecorMineItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorMineItem {
	if (json == null) return json;
	return {
		'ownershipId': json['ownershipId'],
		'cosmeticId': json['cosmeticId'],
		'sku': json['sku'],
		'name': json['name'],
		'surface': json['surface'],
		'slot': json['slot'],
		'tier': json['tier'],
		'acquiredVia': json['acquiredVia'],
		'bound': json['bound'],
		'editionNumber': json['editionNumber'] ?? undefined,
		'maxSupply': json['maxSupply'] ?? undefined,
		'acquiredAt': json['acquiredAt'],
		'previewImageUrl': json['previewImageUrl'] ?? undefined,
		'tint': json['tint'] ?? undefined,
		'unlocksKey': json['unlocksKey'] ?? undefined,
		'unlocksValue': json['unlocksValue'] ?? undefined,
		'mintState': json['mintState'],
		'mintAddress': json['mintAddress'] ?? undefined,
		'mintable': json['mintable'],
	};
}
export function ListWorldDecorMineItemToJSON(value?: ListWorldDecorMineItem | null): any {
	if (value == null) return value;
	return {
		'ownershipId': value.ownershipId,
		'cosmeticId': value.cosmeticId,
		'sku': value.sku,
		'name': value.name,
		'surface': value.surface,
		'slot': value.slot,
		'tier': value.tier,
		'acquiredVia': value.acquiredVia,
		'bound': value.bound,
		'editionNumber': value.editionNumber,
		'maxSupply': value.maxSupply,
		'acquiredAt': value.acquiredAt,
		'previewImageUrl': value.previewImageUrl,
		'tint': value.tint,
		'unlocksKey': value.unlocksKey,
		'unlocksValue': value.unlocksValue,
		'mintState': value.mintState,
		'mintAddress': value.mintAddress,
		'mintable': value.mintable,
	};
}
