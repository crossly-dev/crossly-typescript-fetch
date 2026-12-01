export interface CreateCbxSubjectSpendPlanResponseDataLegs {
	source: CreateCbxSubjectSpendPlanResponseDataLegsSourceEnum;
	baseUnits: string;
}
export enum CreateCbxSubjectSpendPlanResponseDataLegsSourceEnum {
	Earned = 'earned',
	Connected = 'connected',
	Granted = 'granted'
}
export function CreateCbxSubjectSpendPlanResponseDataLegsFromJSON(json: any): CreateCbxSubjectSpendPlanResponseDataLegs {
	return CreateCbxSubjectSpendPlanResponseDataLegsFromJSONTyped(json, false);
}
export function CreateCbxSubjectSpendPlanResponseDataLegsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectSpendPlanResponseDataLegs {
	if (json == null) return json;
	return {
		'source': json['source'],
		'baseUnits': json['baseUnits'],
	};
}
export function CreateCbxSubjectSpendPlanResponseDataLegsToJSON(value?: CreateCbxSubjectSpendPlanResponseDataLegs | null): any {
	if (value == null) return value;
	return {
		'source': value.source,
		'baseUnits': value.baseUnits,
	};
}
