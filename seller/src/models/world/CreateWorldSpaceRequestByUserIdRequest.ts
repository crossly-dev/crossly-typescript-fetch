export interface CreateWorldSpaceRequestByUserIdRequest {
	accept: boolean;
}
export function CreateWorldSpaceRequestByUserIdRequestFromJSON(json: any): CreateWorldSpaceRequestByUserIdRequest {
	return CreateWorldSpaceRequestByUserIdRequestFromJSONTyped(json, false);
}
export function CreateWorldSpaceRequestByUserIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceRequestByUserIdRequest {
	if (json == null) return json;
	return {
		'accept': json['accept'],
	};
}
export function CreateWorldSpaceRequestByUserIdRequestToJSON(value?: CreateWorldSpaceRequestByUserIdRequest | null): any {
	if (value == null) return value;
	return {
		'accept': value.accept,
	};
}
