import { CreateApprovalDecideResponseDataOneOf2DetectedEventSteps, CreateApprovalDecideResponseDataOneOf2DetectedEventStepsFromJSON, CreateApprovalDecideResponseDataOneOf2DetectedEventStepsToJSON } from './CreateApprovalDecideResponseDataOneOf2DetectedEventSteps.ts';
export interface CreateApprovalDecideResponseDataOneOf2DetectedEvent {
	eventKind: string;
	platform?: string | null;
	ruleId?: string | null;
	ruleName?: string | null;
	steps: Array<CreateApprovalDecideResponseDataOneOf2DetectedEventSteps>;
	canConfirm: boolean;
}
export function CreateApprovalDecideResponseDataOneOf2DetectedEventFromJSON(json: any): CreateApprovalDecideResponseDataOneOf2DetectedEvent {
	return CreateApprovalDecideResponseDataOneOf2DetectedEventFromJSONTyped(json, false);
}
export function CreateApprovalDecideResponseDataOneOf2DetectedEventFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateApprovalDecideResponseDataOneOf2DetectedEvent {
	if (json == null) return json;
	return {
		'eventKind': json['eventKind'],
		'platform': json['platform'] ?? undefined,
		'ruleId': json['ruleId'] ?? undefined,
		'ruleName': json['ruleName'] ?? undefined,
		'steps': ((json['steps'] as Array<any>).map(CreateApprovalDecideResponseDataOneOf2DetectedEventStepsFromJSON)),
		'canConfirm': json['canConfirm'],
	};
}
export function CreateApprovalDecideResponseDataOneOf2DetectedEventToJSON(value?: CreateApprovalDecideResponseDataOneOf2DetectedEvent | null): any {
	if (value == null) return value;
	return {
		'eventKind': value.eventKind,
		'platform': value.platform,
		'ruleId': value.ruleId,
		'ruleName': value.ruleName,
		'steps': ((value.steps as Array<any>).map(CreateApprovalDecideResponseDataOneOf2DetectedEventStepsToJSON)),
		'canConfirm': value.canConfirm,
	};
}
