export interface GetBuyerLiveStreamAuctionResponseData {
	id: string;
	slug?: string | null;
	minNextBidCents: number;
}
export function GetBuyerLiveStreamAuctionResponseDataFromJSON(json: any): GetBuyerLiveStreamAuctionResponseData {
	return GetBuyerLiveStreamAuctionResponseDataFromJSONTyped(json, false);
}
export function GetBuyerLiveStreamAuctionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerLiveStreamAuctionResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'slug': json['slug'] ?? undefined,
		'minNextBidCents': json['minNextBidCents'],
	};
}
export function GetBuyerLiveStreamAuctionResponseDataToJSON(value?: GetBuyerLiveStreamAuctionResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'slug': value.slug,
		'minNextBidCents': value.minNextBidCents,
	};
}
