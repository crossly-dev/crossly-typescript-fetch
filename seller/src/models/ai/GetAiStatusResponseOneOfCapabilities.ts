export interface GetAiStatusResponseOneOfCapabilities {
	vision: boolean;
	jsonMode: boolean;
}
export function GetAiStatusResponseOneOfCapabilitiesFromJSON(json: any): GetAiStatusResponseOneOfCapabilities {
	return GetAiStatusResponseOneOfCapabilitiesFromJSONTyped(json, false);
}
export function GetAiStatusResponseOneOfCapabilitiesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiStatusResponseOneOfCapabilities {
	if (json == null) return json;
	return {
		'vision': json['vision'],
		'jsonMode': json['jsonMode'],
	};
}
export function GetAiStatusResponseOneOfCapabilitiesToJSON(value?: GetAiStatusResponseOneOfCapabilities | null): any {
	if (value == null) return value;
	return {
		'vision': value.vision,
		'jsonMode': value.jsonMode,
	};
}
