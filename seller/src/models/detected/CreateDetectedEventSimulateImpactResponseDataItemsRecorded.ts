/** What the engine decided when it happened. */
export interface CreateDetectedEventSimulateImpactResponseDataItemsRecorded {
	ruleId?: string | null;
	status: string;
}
export function CreateDetectedEventSimulateImpactResponseDataItemsRecordedFromJSON(json: any): CreateDetectedEventSimulateImpactResponseDataItemsRecorded {
	return CreateDetectedEventSimulateImpactResponseDataItemsRecordedFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateImpactResponseDataItemsRecordedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateImpactResponseDataItemsRecorded {
	if (json == null) return json;
	return {
		'ruleId': json['ruleId'] ?? undefined,
		'status': json['status'],
	};
}
export function CreateDetectedEventSimulateImpactResponseDataItemsRecordedToJSON(value?: CreateDetectedEventSimulateImpactResponseDataItemsRecorded | null): any {
	if (value == null) return value;
	return {
		'ruleId': value.ruleId,
		'status': value.status,
	};
}
