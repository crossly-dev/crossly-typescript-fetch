export interface EnabledRequest {
	enabled: boolean;
}
export function EnabledRequestFromJSON(json: any): EnabledRequest {
	return EnabledRequestFromJSONTyped(json, false);
}
export function EnabledRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): EnabledRequest {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
	};
}
export function EnabledRequestToJSON(value?: EnabledRequest | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
	};
}
