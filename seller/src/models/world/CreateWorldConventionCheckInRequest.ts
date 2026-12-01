export interface CreateWorldConventionCheckInRequest {
	exhibitorId?: string | null;
}
export function CreateWorldConventionCheckInRequestFromJSON(json: any): CreateWorldConventionCheckInRequest {
	return CreateWorldConventionCheckInRequestFromJSONTyped(json, false);
}
export function CreateWorldConventionCheckInRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionCheckInRequest {
	if (json == null) return json;
	return {
		'exhibitorId': json['exhibitorId'] ?? undefined,
	};
}
export function CreateWorldConventionCheckInRequestToJSON(value?: CreateWorldConventionCheckInRequest | null): any {
	if (value == null) return value;
	return {
		'exhibitorId': value.exhibitorId,
	};
}
