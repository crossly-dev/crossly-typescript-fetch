export interface CreateEmailEventConfirmRequest {
	platformListingDbId?: string;
}
export function CreateEmailEventConfirmRequestFromJSON(json: any): CreateEmailEventConfirmRequest {
	return CreateEmailEventConfirmRequestFromJSONTyped(json, false);
}
export function CreateEmailEventConfirmRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailEventConfirmRequest {
	if (json == null) return json;
	return {
		'platformListingDbId': json['platformListingDbId'] ?? undefined,
	};
}
export function CreateEmailEventConfirmRequestToJSON(value?: CreateEmailEventConfirmRequest | null): any {
	if (value == null) return value;
	return {
		'platformListingDbId': value.platformListingDbId,
	};
}
