export interface CreateDetectedEventRuleResetDefaultRequest {
	keys?: Array<string>;
}
export function CreateDetectedEventRuleResetDefaultRequestFromJSON(json: any): CreateDetectedEventRuleResetDefaultRequest {
	return CreateDetectedEventRuleResetDefaultRequestFromJSONTyped(json, false);
}
export function CreateDetectedEventRuleResetDefaultRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleResetDefaultRequest {
	if (json == null) return json;
	return {
		'keys': json['keys'] ?? undefined,
	};
}
export function CreateDetectedEventRuleResetDefaultRequestToJSON(value?: CreateDetectedEventRuleResetDefaultRequest | null): any {
	if (value == null) return value;
	return {
		'keys': value.keys,
	};
}
