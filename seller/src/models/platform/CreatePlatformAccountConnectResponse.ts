export interface CreatePlatformAccountConnectResponse {
	status: string;
	accountId: string;
	needsFirstSync: boolean;
}
export function CreatePlatformAccountConnectResponseFromJSON(json: any): CreatePlatformAccountConnectResponse {
	return CreatePlatformAccountConnectResponseFromJSONTyped(json, false);
}
export function CreatePlatformAccountConnectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePlatformAccountConnectResponse {
	if (json == null) return json;
	return {
		'status': json['status'],
		'accountId': json['accountId'],
		'needsFirstSync': json['needsFirstSync'],
	};
}
export function CreatePlatformAccountConnectResponseToJSON(value?: CreatePlatformAccountConnectResponse | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'accountId': value.accountId,
		'needsFirstSync': value.needsFirstSync,
	};
}
