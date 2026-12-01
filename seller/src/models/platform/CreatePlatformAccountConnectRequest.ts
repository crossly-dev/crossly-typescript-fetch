export interface CreatePlatformAccountConnectRequest {
	/**
	 * Reconnect this EXACT row instead of "whichever archived/needs_reauth
	 * row on this platform comes first" — see the parity note on the
	 * internal /api/platform-accounts/:platform/connect handler.
	 */
	accountId?: string;
}
export function CreatePlatformAccountConnectRequestFromJSON(json: any): CreatePlatformAccountConnectRequest {
	return CreatePlatformAccountConnectRequestFromJSONTyped(json, false);
}
export function CreatePlatformAccountConnectRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePlatformAccountConnectRequest {
	if (json == null) return json;
	return {
		'accountId': json['accountId'] ?? undefined,
	};
}
export function CreatePlatformAccountConnectRequestToJSON(value?: CreatePlatformAccountConnectRequest | null): any {
	if (value == null) return value;
	return {
		'accountId': value.accountId,
	};
}
