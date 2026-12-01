export interface GetWorldGameServerResponseDataPrivateServers {
	subscriptionId: string;
	name: string;
	placeId?: string | null;
	status: string;
	currentPeriodEnd: string;
}
export function GetWorldGameServerResponseDataPrivateServersFromJSON(json: any): GetWorldGameServerResponseDataPrivateServers {
	return GetWorldGameServerResponseDataPrivateServersFromJSONTyped(json, false);
}
export function GetWorldGameServerResponseDataPrivateServersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameServerResponseDataPrivateServers {
	if (json == null) return json;
	return {
		'subscriptionId': json['subscriptionId'],
		'name': json['name'],
		'placeId': json['placeId'] ?? undefined,
		'status': json['status'],
		'currentPeriodEnd': json['currentPeriodEnd'],
	};
}
export function GetWorldGameServerResponseDataPrivateServersToJSON(value?: GetWorldGameServerResponseDataPrivateServers | null): any {
	if (value == null) return value;
	return {
		'subscriptionId': value.subscriptionId,
		'name': value.name,
		'placeId': value.placeId,
		'status': value.status,
		'currentPeriodEnd': value.currentPeriodEnd,
	};
}
