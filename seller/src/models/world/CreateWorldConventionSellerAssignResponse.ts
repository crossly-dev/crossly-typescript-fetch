export interface CreateWorldConventionSellerAssignResponse {
	exhibitorId: string;
	boothKey?: string | null;
}
export function CreateWorldConventionSellerAssignResponseFromJSON(json: any): CreateWorldConventionSellerAssignResponse {
	return CreateWorldConventionSellerAssignResponseFromJSONTyped(json, false);
}
export function CreateWorldConventionSellerAssignResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionSellerAssignResponse {
	if (json == null) return json;
	return {
		'exhibitorId': json['exhibitorId'],
		'boothKey': json['boothKey'] ?? undefined,
	};
}
export function CreateWorldConventionSellerAssignResponseToJSON(value?: CreateWorldConventionSellerAssignResponse | null): any {
	if (value == null) return value;
	return {
		'exhibitorId': value.exhibitorId,
		'boothKey': value.boothKey,
	};
}
