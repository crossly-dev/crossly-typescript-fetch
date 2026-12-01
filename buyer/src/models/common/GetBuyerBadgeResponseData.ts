export interface GetBuyerBadgeResponseData {
	unreadMessages: number;
	offersAwaitingYou: number;
	offersToPay: number;
	ordersToReview: number;
	total: number;
}
export function GetBuyerBadgeResponseDataFromJSON(json: any): GetBuyerBadgeResponseData {
	return GetBuyerBadgeResponseDataFromJSONTyped(json, false);
}
export function GetBuyerBadgeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerBadgeResponseData {
	if (json == null) return json;
	return {
		'unreadMessages': json['unreadMessages'],
		'offersAwaitingYou': json['offersAwaitingYou'],
		'offersToPay': json['offersToPay'],
		'ordersToReview': json['ordersToReview'],
		'total': json['total'],
	};
}
export function GetBuyerBadgeResponseDataToJSON(value?: GetBuyerBadgeResponseData | null): any {
	if (value == null) return value;
	return {
		'unreadMessages': value.unreadMessages,
		'offersAwaitingYou': value.offersAwaitingYou,
		'offersToPay': value.offersToPay,
		'ordersToReview': value.ordersToReview,
		'total': value.total,
	};
}
