export interface CreateDetectedEventSimulateResponseDataResolutionTrace {
	ruleId: string;
	outcome: CreateDetectedEventSimulateResponseDataResolutionTraceOutcomeEnum;
}
export enum CreateDetectedEventSimulateResponseDataResolutionTraceOutcomeEnum {
	Then = 'then',
	Else = 'else',
	FilterMiss = 'filter_miss',
	Disabled = 'disabled',
	ThenContinue = 'then_continue',
	FallThrough = 'fall_through',
	NotReached = 'not_reached'
}
export function CreateDetectedEventSimulateResponseDataResolutionTraceFromJSON(json: any): CreateDetectedEventSimulateResponseDataResolutionTrace {
	return CreateDetectedEventSimulateResponseDataResolutionTraceFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateResponseDataResolutionTraceFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateResponseDataResolutionTrace {
	if (json == null) return json;
	return {
		'ruleId': json['ruleId'],
		'outcome': json['outcome'],
	};
}
export function CreateDetectedEventSimulateResponseDataResolutionTraceToJSON(value?: CreateDetectedEventSimulateResponseDataResolutionTrace | null): any {
	if (value == null) return value;
	return {
		'ruleId': value.ruleId,
		'outcome': value.outcome,
	};
}
