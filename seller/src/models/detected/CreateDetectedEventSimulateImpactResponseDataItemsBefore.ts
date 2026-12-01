export interface CreateDetectedEventSimulateImpactResponseDataItemsBefore {
	ruleId?: string | null;
	actions: Array<string>;
}
export function CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSON(json: any): CreateDetectedEventSimulateImpactResponseDataItemsBefore {
	return CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateImpactResponseDataItemsBeforeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateImpactResponseDataItemsBefore {
	if (json == null) return json;
	return {
		'ruleId': json['ruleId'] ?? undefined,
		'actions': json['actions'],
	};
}
export function CreateDetectedEventSimulateImpactResponseDataItemsBeforeToJSON(value?: CreateDetectedEventSimulateImpactResponseDataItemsBefore | null): any {
	if (value == null) return value;
	return {
		'ruleId': value.ruleId,
		'actions': value.actions,
	};
}
