export interface GetHubCapabilityResponseDataDecor {
	live: boolean;
	message?: string | null;
}
export function GetHubCapabilityResponseDataDecorFromJSON(json: any): GetHubCapabilityResponseDataDecor {
	return GetHubCapabilityResponseDataDecorFromJSONTyped(json, false);
}
export function GetHubCapabilityResponseDataDecorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubCapabilityResponseDataDecor {
	if (json == null) return json;
	return {
		'live': json['live'],
		'message': json['message'] ?? undefined,
	};
}
export function GetHubCapabilityResponseDataDecorToJSON(value?: GetHubCapabilityResponseDataDecor | null): any {
	if (value == null) return value;
	return {
		'live': value.live,
		'message': value.message,
	};
}
