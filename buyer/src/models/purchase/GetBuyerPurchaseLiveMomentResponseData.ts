export interface GetBuyerPurchaseLiveMomentResponseData {
	streamId: string;
	title: string;
	sellerUserId: string;
	status: string;
	replayUrl?: string | null;
	offsetSeconds: number;
	soldAt: string;
}
export function GetBuyerPurchaseLiveMomentResponseDataFromJSON(json: any): GetBuyerPurchaseLiveMomentResponseData {
	return GetBuyerPurchaseLiveMomentResponseDataFromJSONTyped(json, false);
}
export function GetBuyerPurchaseLiveMomentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPurchaseLiveMomentResponseData {
	if (json == null) return json;
	return {
		'streamId': json['streamId'],
		'title': json['title'],
		'sellerUserId': json['sellerUserId'],
		'status': json['status'],
		'replayUrl': json['replayUrl'] ?? undefined,
		'offsetSeconds': json['offsetSeconds'],
		'soldAt': json['soldAt'],
	};
}
export function GetBuyerPurchaseLiveMomentResponseDataToJSON(value?: GetBuyerPurchaseLiveMomentResponseData | null): any {
	if (value == null) return value;
	return {
		'streamId': value.streamId,
		'title': value.title,
		'sellerUserId': value.sellerUserId,
		'status': value.status,
		'replayUrl': value.replayUrl,
		'offsetSeconds': value.offsetSeconds,
		'soldAt': value.soldAt,
	};
}
