export interface GetSellerProfileResponseDataConnections {
	platform: string;
	username?: string | null;
}
export function GetSellerProfileResponseDataConnectionsFromJSON(json: any): GetSellerProfileResponseDataConnections {
	return GetSellerProfileResponseDataConnectionsFromJSONTyped(json, false);
}
export function GetSellerProfileResponseDataConnectionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataConnections {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'username': json['username'] ?? undefined,
	};
}
export function GetSellerProfileResponseDataConnectionsToJSON(value?: GetSellerProfileResponseDataConnections | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'username': value.username,
	};
}
