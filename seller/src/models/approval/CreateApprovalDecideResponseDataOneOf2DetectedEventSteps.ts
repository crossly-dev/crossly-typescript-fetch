export interface CreateApprovalDecideResponseDataOneOf2DetectedEventSteps {
	action: string;
	targetLabel: string;
}
export function CreateApprovalDecideResponseDataOneOf2DetectedEventStepsFromJSON(json: any): CreateApprovalDecideResponseDataOneOf2DetectedEventSteps {
	return CreateApprovalDecideResponseDataOneOf2DetectedEventStepsFromJSONTyped(json, false);
}
export function CreateApprovalDecideResponseDataOneOf2DetectedEventStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideResponseDataOneOf2DetectedEventSteps {
	if (json == null) return json;
	return {
		'action': json['action'],
		'targetLabel': json['targetLabel'],
	};
}
export function CreateApprovalDecideResponseDataOneOf2DetectedEventStepsToJSON(value?: CreateApprovalDecideResponseDataOneOf2DetectedEventSteps | null): any {
	if (value == null) return value;
	return {
		'action': value.action,
		'targetLabel': value.targetLabel,
	};
}
