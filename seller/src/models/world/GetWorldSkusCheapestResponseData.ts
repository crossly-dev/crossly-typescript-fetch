export interface GetWorldSkusCheapestResponseData {
	listingSlug: string;
	priceCents: number;
	roomSlug?: string | null;
	itemId?: string | null;
}
export function GetWorldSkusCheapestResponseDataFromJSON(json: any): GetWorldSkusCheapestResponseData {
	return GetWorldSkusCheapestResponseDataFromJSONTyped(json, false);
}
export function GetWorldSkusCheapestResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldSkusCheapestResponseData {
	if (json == null) return json;
	return {
		'listingSlug': json['listingSlug'],
		'priceCents': json['priceCents'],
		'roomSlug': json['roomSlug'] ?? undefined,
		'itemId': json['itemId'] ?? undefined,
	};
}
export function GetWorldSkusCheapestResponseDataToJSON(value?: GetWorldSkusCheapestResponseData | null): any {
	if (value == null) return value;
	return {
		'listingSlug': value.listingSlug,
		'priceCents': value.priceCents,
		'roomSlug': value.roomSlug,
		'itemId': value.itemId,
	};
}
