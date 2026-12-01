export interface ListWorldDecorMarketItem {
	listingId: string;
	key: string;
	value: string;
	pair: string;
	name: string;
	editionNumber?: number | null;
	maxSupply?: number | null;
	/** COSM, as a decimal string (amounts cross the wire as strings). */
	ask: string;
	askBaseUnits: string;
	previewImageUrl?: string | null;
	sellerName: string;
	mine: boolean;
	/** Your own listings only: which copy is up (so your inventory can say "listed"). */
	ownershipId?: string | null;
	listedAt: string;
}
export function ListWorldDecorMarketItemFromJSON(json: any): ListWorldDecorMarketItem {
	return ListWorldDecorMarketItemFromJSONTyped(json, false);
}
export function ListWorldDecorMarketItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldDecorMarketItem {
	if (json == null) return json;
	return {
		'listingId': json['listingId'],
		'key': json['key'],
		'value': json['value'],
		'pair': json['pair'],
		'name': json['name'],
		'editionNumber': json['editionNumber'] ?? undefined,
		'maxSupply': json['maxSupply'] ?? undefined,
		'ask': json['ask'],
		'askBaseUnits': json['askBaseUnits'],
		'previewImageUrl': json['previewImageUrl'] ?? undefined,
		'sellerName': json['sellerName'],
		'mine': json['mine'],
		'ownershipId': json['ownershipId'] ?? undefined,
		'listedAt': json['listedAt'],
	};
}
export function ListWorldDecorMarketItemToJSON(value?: ListWorldDecorMarketItem | null): any {
	if (value == null) return value;
	return {
		'listingId': value.listingId,
		'key': value.key,
		'value': value.value,
		'pair': value.pair,
		'name': value.name,
		'editionNumber': value.editionNumber,
		'maxSupply': value.maxSupply,
		'ask': value.ask,
		'askBaseUnits': value.askBaseUnits,
		'previewImageUrl': value.previewImageUrl,
		'sellerName': value.sellerName,
		'mine': value.mine,
		'ownershipId': value.ownershipId,
		'listedAt': value.listedAt,
	};
}
