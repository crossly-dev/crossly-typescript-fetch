export interface GetWeb3ProfileResponseListings {
	orderHash: string;
	chain: string;
	kind: GetWeb3ProfileResponseListingsKindEnum;
	contract: string;
	tokenId?: string | null;
	priceWei: string;
	currency: string;
	itemName?: string | null;
	itemImage?: string | null;
	collectionName?: string | null;
	endTime: Date;
}
export enum GetWeb3ProfileResponseListingsKindEnum {
	Listing = 'listing',
	Bundle = 'bundle',
	Offer = 'offer',
	PrivateListing = 'private_listing',
	CollectionOffer = 'collection_offer',
	TraitOffer = 'trait_offer'
}
export function GetWeb3ProfileResponseListingsFromJSON(json: any): GetWeb3ProfileResponseListings {
	return GetWeb3ProfileResponseListingsFromJSONTyped(json, false);
}
export function GetWeb3ProfileResponseListingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3ProfileResponseListings {
	if (json == null) return json;
	return {
		'orderHash': json['orderHash'],
		'chain': json['chain'],
		'kind': json['kind'],
		'contract': json['contract'],
		'tokenId': json['tokenId'] ?? undefined,
		'priceWei': json['priceWei'],
		'currency': json['currency'],
		'itemName': json['itemName'] ?? undefined,
		'itemImage': json['itemImage'] ?? undefined,
		'collectionName': json['collectionName'] ?? undefined,
		'endTime': (new Date(json['endTime'])),
	};
}
export function GetWeb3ProfileResponseListingsToJSON(value?: GetWeb3ProfileResponseListings | null): any {
	if (value == null) return value;
	return {
		'orderHash': value.orderHash,
		'chain': value.chain,
		'kind': value.kind,
		'contract': value.contract,
		'tokenId': value.tokenId,
		'priceWei': value.priceWei,
		'currency': value.currency,
		'itemName': value.itemName,
		'itemImage': value.itemImage,
		'collectionName': value.collectionName,
		'endTime': (value.endTime.toISOString()),
	};
}
