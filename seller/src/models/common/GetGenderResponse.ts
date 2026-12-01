export interface GetGenderResponse {
	genders: Array<string>;
}
export function GetGenderResponseFromJSON(json: any): GetGenderResponse {
	return GetGenderResponseFromJSONTyped(json, false);
}
export function GetGenderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGenderResponse {
	if (json == null) return json;
	return {
		'genders': json['genders'],
	};
}
export function GetGenderResponseToJSON(value?: GetGenderResponse | null): any {
	if (value == null) return value;
	return {
		'genders': value.genders,
	};
}
