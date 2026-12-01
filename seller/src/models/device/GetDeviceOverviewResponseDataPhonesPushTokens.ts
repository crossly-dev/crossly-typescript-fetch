export interface GetDeviceOverviewResponseDataPhonesPushTokens {
	id: string;
	/** ios | android | web */
	platform: string;
	createdAt: string;
	lastUsedAt: string;
}
export function GetDeviceOverviewResponseDataPhonesPushTokensFromJSON(json: any): GetDeviceOverviewResponseDataPhonesPushTokens {
	return GetDeviceOverviewResponseDataPhonesPushTokensFromJSONTyped(json, false);
}
export function GetDeviceOverviewResponseDataPhonesPushTokensFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataPhonesPushTokens {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platform': json['platform'],
		'createdAt': json['createdAt'],
		'lastUsedAt': json['lastUsedAt'],
	};
}
export function GetDeviceOverviewResponseDataPhonesPushTokensToJSON(value?: GetDeviceOverviewResponseDataPhonesPushTokens | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platform': value.platform,
		'createdAt': value.createdAt,
		'lastUsedAt': value.lastUsedAt,
	};
}
