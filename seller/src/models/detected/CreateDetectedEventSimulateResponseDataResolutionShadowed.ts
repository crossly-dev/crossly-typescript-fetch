export interface CreateDetectedEventSimulateResponseDataResolutionShadowed {
	ruleId: string;
	by: string;
}
export function CreateDetectedEventSimulateResponseDataResolutionShadowedFromJSON(json: any): CreateDetectedEventSimulateResponseDataResolutionShadowed {
	return CreateDetectedEventSimulateResponseDataResolutionShadowedFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateResponseDataResolutionShadowedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateResponseDataResolutionShadowed {
	if (json == null) return json;
	return {
		'ruleId': json['ruleId'],
		'by': json['by'],
	};
}
export function CreateDetectedEventSimulateResponseDataResolutionShadowedToJSON(value?: CreateDetectedEventSimulateResponseDataResolutionShadowed | null): any {
	if (value == null) return value;
	return {
		'ruleId': value.ruleId,
		'by': value.by,
	};
}
