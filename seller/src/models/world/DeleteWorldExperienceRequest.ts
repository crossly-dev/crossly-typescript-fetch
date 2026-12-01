export interface DeleteWorldExperienceRequest {
	confirmName: string;
}
export function DeleteWorldExperienceRequestFromJSON(json: any): DeleteWorldExperienceRequest {
	return DeleteWorldExperienceRequestFromJSONTyped(json, false);
}
export function DeleteWorldExperienceRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldExperienceRequest {
	if (json == null) return json;
	return {
		'confirmName': json['confirmName'],
	};
}
export function DeleteWorldExperienceRequestToJSON(value?: DeleteWorldExperienceRequest | null): any {
	if (value == null) return value;
	return {
		'confirmName': value.confirmName,
	};
}
