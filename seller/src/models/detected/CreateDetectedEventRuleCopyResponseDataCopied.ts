export interface CreateDetectedEventRuleCopyResponseDataCopied {
	storefrontId: string;
	ruleId: string;
	replaced: boolean;
}
export function CreateDetectedEventRuleCopyResponseDataCopiedFromJSON(json: any): CreateDetectedEventRuleCopyResponseDataCopied {
	return CreateDetectedEventRuleCopyResponseDataCopiedFromJSONTyped(json, false);
}
export function CreateDetectedEventRuleCopyResponseDataCopiedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleCopyResponseDataCopied {
	if (json == null) return json;
	return {
		'storefrontId': json['storefrontId'],
		'ruleId': json['ruleId'],
		'replaced': json['replaced'],
	};
}
export function CreateDetectedEventRuleCopyResponseDataCopiedToJSON(value?: CreateDetectedEventRuleCopyResponseDataCopied | null): any {
	if (value == null) return value;
	return {
		'storefrontId': value.storefrontId,
		'ruleId': value.ruleId,
		'replaced': value.replaced,
	};
}
