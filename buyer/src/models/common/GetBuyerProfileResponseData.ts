export interface GetBuyerProfileResponseData {
	id: string;
	email: string;
	displayName?: string | null;
	shippingAddress?: { [key: string]: any; } | null;
	bucksBalanceCents: number;
}
export function GetBuyerProfileResponseDataFromJSON(json: any): GetBuyerProfileResponseData {
	return GetBuyerProfileResponseDataFromJSONTyped(json, false);
}
export function GetBuyerProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerProfileResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'email': json['email'],
		'displayName': json['displayName'] ?? undefined,
		'shippingAddress': json['shippingAddress'] ?? undefined,
		'bucksBalanceCents': json['bucksBalanceCents'],
	};
}
export function GetBuyerProfileResponseDataToJSON(value?: GetBuyerProfileResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'email': value.email,
		'displayName': value.displayName,
		'shippingAddress': value.shippingAddress,
		'bucksBalanceCents': value.bucksBalanceCents,
	};
}
