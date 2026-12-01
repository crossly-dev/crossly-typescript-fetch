export interface CreateCbxSubjectRequest {
	externalUserId: string;
}
export function CreateCbxSubjectRequestFromJSON(json: any): CreateCbxSubjectRequest {
	return CreateCbxSubjectRequestFromJSONTyped(json, false);
}
export function CreateCbxSubjectRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSubjectRequest {
	if (json == null) return json;
	return {
		'externalUserId': json['externalUserId'],
	};
}
export function CreateCbxSubjectRequestToJSON(value?: CreateCbxSubjectRequest | null): any {
	if (value == null) return value;
	return {
		'externalUserId': value.externalUserId,
	};
}
