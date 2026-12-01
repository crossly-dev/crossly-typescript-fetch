export interface GetWeb3CollectionResponseStats {
	floorWei?: string | null;
	listed: number;
	volumeWei: string;
	sales: number;
	bestCollectionOfferWei?: string | null;
}
export function GetWeb3CollectionResponseStatsFromJSON(json: any): GetWeb3CollectionResponseStats {
	return GetWeb3CollectionResponseStatsFromJSONTyped(json, false);
}
export function GetWeb3CollectionResponseStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionResponseStats {
	if (json == null) return json;
	return {
		'floorWei': json['floorWei'] ?? undefined,
		'listed': json['listed'],
		'volumeWei': json['volumeWei'],
		'sales': json['sales'],
		'bestCollectionOfferWei': json['bestCollectionOfferWei'] ?? undefined,
	};
}
export function GetWeb3CollectionResponseStatsToJSON(value?: GetWeb3CollectionResponseStats | null): any {
	if (value == null) return value;
	return {
		'floorWei': value.floorWei,
		'listed': value.listed,
		'volumeWei': value.volumeWei,
		'sales': value.sales,
		'bestCollectionOfferWei': value.bestCollectionOfferWei,
	};
}
