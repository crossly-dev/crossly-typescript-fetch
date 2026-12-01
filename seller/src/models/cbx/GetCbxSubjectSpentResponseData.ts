export interface GetCbxSubjectSpentResponseData {
	spentBaseUnits: string;
}
export function GetCbxSubjectSpentResponseDataFromJSON(json: any): GetCbxSubjectSpentResponseData {
	return GetCbxSubjectSpentResponseDataFromJSONTyped(json, false);
}
export function GetCbxSubjectSpentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCbxSubjectSpentResponseData {
	if (json == null) return json;
	return {
		'spentBaseUnits': json['spentBaseUnits'],
	};
}
export function GetCbxSubjectSpentResponseDataToJSON(value?: GetCbxSubjectSpentResponseData | null): any {
	if (value == null) return value;
	return {
		'spentBaseUnits': value.spentBaseUnits,
	};
}
