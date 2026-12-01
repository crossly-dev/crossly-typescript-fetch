/** Trailing 12 months, taxable, per channel (cents). */
export interface GetBookNexusResponseDataStatesByChannel {
	storefront: number;
	live: number;
	wholesale: number;
	pos: number;
}
export function GetBookNexusResponseDataStatesByChannelFromJSON(json: any): GetBookNexusResponseDataStatesByChannel {
	return GetBookNexusResponseDataStatesByChannelFromJSONTyped(json, false);
}
export function GetBookNexusResponseDataStatesByChannelFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookNexusResponseDataStatesByChannel {
	if (json == null) return json;
	return {
		'storefront': json['storefront'],
		'live': json['live'],
		'wholesale': json['wholesale'],
		'pos': json['pos'],
	};
}
export function GetBookNexusResponseDataStatesByChannelToJSON(value?: GetBookNexusResponseDataStatesByChannel | null): any {
	if (value == null) return value;
	return {
		'storefront': value.storefront,
		'live': value.live,
		'wholesale': value.wholesale,
		'pos': value.pos,
	};
}
