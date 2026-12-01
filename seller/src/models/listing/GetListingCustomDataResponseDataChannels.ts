export interface GetListingCustomDataResponseDataChannels {
	channelId: string;
	name: string;
	iconColor?: string | null;
	platform: string;
	status?: GetListingCustomDataResponseDataChannelsStatusEnum;
	url?: string | null;
	/** Dollars; null = the listing's own price. */
	price?: number | null;
	platformListingId?: string | null;
	soldAt?: string | null;
	updatedAt?: string | null;
}
export enum GetListingCustomDataResponseDataChannelsStatusEnum {
	Listed = 'listed',
	Sold = 'sold',
	Ended = 'ended'
}
export function GetListingCustomDataResponseDataChannelsFromJSON(json: any): GetListingCustomDataResponseDataChannels {
	return GetListingCustomDataResponseDataChannelsFromJSONTyped(json, false);
}
export function GetListingCustomDataResponseDataChannelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingCustomDataResponseDataChannels {
	if (json == null) return json;
	return {
		'channelId': json['channelId'],
		'name': json['name'],
		'iconColor': json['iconColor'] ?? undefined,
		'platform': json['platform'],
		'status': json['status'] ?? undefined,
		'url': json['url'] ?? undefined,
		'price': json['price'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
		'soldAt': json['soldAt'] ?? undefined,
		'updatedAt': json['updatedAt'] ?? undefined,
	};
}
export function GetListingCustomDataResponseDataChannelsToJSON(value?: GetListingCustomDataResponseDataChannels | null): any {
	if (value == null) return value;
	return {
		'channelId': value.channelId,
		'name': value.name,
		'iconColor': value.iconColor,
		'platform': value.platform,
		'status': value.status,
		'url': value.url,
		'price': value.price,
		'platformListingId': value.platformListingId,
		'soldAt': value.soldAt,
		'updatedAt': value.updatedAt,
	};
}
