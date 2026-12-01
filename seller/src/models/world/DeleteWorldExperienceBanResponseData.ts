export interface DeleteWorldExperienceBanResponseData {
	lifted: boolean;
}
export function DeleteWorldExperienceBanResponseDataFromJSON(json: any): DeleteWorldExperienceBanResponseData {
	return DeleteWorldExperienceBanResponseDataFromJSONTyped(json, false);
}
export function DeleteWorldExperienceBanResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceBanResponseData {
	if (json == null) return json;
	return {
		'lifted': json['lifted'],
	};
}
export function DeleteWorldExperienceBanResponseDataToJSON(value?: DeleteWorldExperienceBanResponseData | null): any {
	if (value == null) return value;
	return {
		'lifted': value.lifted,
	};
}
