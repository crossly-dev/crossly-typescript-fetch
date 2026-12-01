export interface CreateCbxSubjectStakeUnstakeResponseData {
	unlocksAt: string;
	cooldownDays: number;
	baseUnits: string;
}
export function CreateCbxSubjectStakeUnstakeResponseDataFromJSON(json: any): CreateCbxSubjectStakeUnstakeResponseData {
	return CreateCbxSubjectStakeUnstakeResponseDataFromJSONTyped(json, false);
}
export function CreateCbxSubjectStakeUnstakeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectStakeUnstakeResponseData {
	if (json == null) return json;
	return {
		'unlocksAt': json['unlocksAt'],
		'cooldownDays': json['cooldownDays'],
		'baseUnits': json['baseUnits'],
	};
}
export function CreateCbxSubjectStakeUnstakeResponseDataToJSON(value?: CreateCbxSubjectStakeUnstakeResponseData | null): any {
	if (value == null) return value;
	return {
		'unlocksAt': value.unlocksAt,
		'cooldownDays': value.cooldownDays,
		'baseUnits': value.baseUnits,
	};
}
