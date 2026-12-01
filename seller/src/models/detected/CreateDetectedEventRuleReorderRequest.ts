export interface CreateDetectedEventRuleReorderRequest {
	ids: Array<string>;
}
export function CreateDetectedEventRuleReorderRequestFromJSON(json: any): CreateDetectedEventRuleReorderRequest {
	return CreateDetectedEventRuleReorderRequestFromJSONTyped(json, false);
}
export function CreateDetectedEventRuleReorderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleReorderRequest {
	if (json == null) return json;
	return {
		'ids': json['ids'],
	};
}
export function CreateDetectedEventRuleReorderRequestToJSON(value?: CreateDetectedEventRuleReorderRequest | null): any {
	if (value == null) return value;
	return {
		'ids': value.ids,
	};
}
