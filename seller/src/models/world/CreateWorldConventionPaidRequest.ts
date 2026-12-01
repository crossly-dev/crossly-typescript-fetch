export interface CreateWorldConventionPaidRequest {
	username: string;
}
export function CreateWorldConventionPaidRequestFromJSON(json: any): CreateWorldConventionPaidRequest {
	return CreateWorldConventionPaidRequestFromJSONTyped(json, false);
}
export function CreateWorldConventionPaidRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionPaidRequest {
	if (json == null) return json;
	return {
		'username': json['username'],
	};
}
export function CreateWorldConventionPaidRequestToJSON(value?: CreateWorldConventionPaidRequest | null): any {
	if (value == null) return value;
	return {
		'username': value.username,
	};
}
