export interface CreateWorldConventionCheckInResponse {
	checkedInAt: string;
	already: boolean;
}
export function CreateWorldConventionCheckInResponseFromJSON(json: any): CreateWorldConventionCheckInResponse {
	return CreateWorldConventionCheckInResponseFromJSONTyped(json, false);
}
export function CreateWorldConventionCheckInResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionCheckInResponse {
	if (json == null) return json;
	return {
		'checkedInAt': json['checkedInAt'],
		'already': json['already'],
	};
}
export function CreateWorldConventionCheckInResponseToJSON(value?: CreateWorldConventionCheckInResponse | null): any {
	if (value == null) return value;
	return {
		'checkedInAt': value.checkedInAt,
		'already': value.already,
	};
}
