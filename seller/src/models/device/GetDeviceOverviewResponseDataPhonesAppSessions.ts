export interface GetDeviceOverviewResponseDataPhonesAppSessions {
	id: string;
	device: string;
	location?: string | null;
	lastActiveAt?: string | null;
	isCurrent: boolean;
}
export function GetDeviceOverviewResponseDataPhonesAppSessionsFromJSON(json: any): GetDeviceOverviewResponseDataPhonesAppSessions {
	return GetDeviceOverviewResponseDataPhonesAppSessionsFromJSONTyped(json, false);
}
export function GetDeviceOverviewResponseDataPhonesAppSessionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeviceOverviewResponseDataPhonesAppSessions {
	if (json == null) return json;
	return {
		'id': json['id'],
		'device': json['device'],
		'location': json['location'] ?? undefined,
		'lastActiveAt': json['lastActiveAt'] ?? undefined,
		'isCurrent': json['isCurrent'],
	};
}
export function GetDeviceOverviewResponseDataPhonesAppSessionsToJSON(value?: GetDeviceOverviewResponseDataPhonesAppSessions | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'device': value.device,
		'location': value.location,
		'lastActiveAt': value.lastActiveAt,
		'isCurrent': value.isCurrent,
	};
}
