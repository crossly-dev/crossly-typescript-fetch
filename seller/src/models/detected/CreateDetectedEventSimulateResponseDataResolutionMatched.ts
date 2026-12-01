export interface CreateDetectedEventSimulateResponseDataResolutionMatched {
	ruleId: string;
	branch: CreateDetectedEventSimulateResponseDataResolutionMatchedBranchEnum;
	actions: Array<any>;
}
export enum CreateDetectedEventSimulateResponseDataResolutionMatchedBranchEnum {
	Then = 'then',
	Else = 'else'
}
export function CreateDetectedEventSimulateResponseDataResolutionMatchedFromJSON(json: any): CreateDetectedEventSimulateResponseDataResolutionMatched {
	return CreateDetectedEventSimulateResponseDataResolutionMatchedFromJSONTyped(json, false);
}
export function CreateDetectedEventSimulateResponseDataResolutionMatchedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventSimulateResponseDataResolutionMatched {
	if (json == null) return json;
	return {
		'ruleId': json['ruleId'],
		'branch': json['branch'],
		'actions': json['actions'],
	};
}
export function CreateDetectedEventSimulateResponseDataResolutionMatchedToJSON(value?: CreateDetectedEventSimulateResponseDataResolutionMatched | null): any {
	if (value == null) return value;
	return {
		'ruleId': value.ruleId,
		'branch': value.branch,
		'actions': value.actions,
	};
}
