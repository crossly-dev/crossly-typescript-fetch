export interface CreateConnectionLightspeedXTokenRequest {
	domainPrefix: string;
	accessToken: string;
}
export function CreateConnectionLightspeedXTokenRequestFromJSON(json: any): CreateConnectionLightspeedXTokenRequest {
	return CreateConnectionLightspeedXTokenRequestFromJSONTyped(json, false);
}
export function CreateConnectionLightspeedXTokenRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionLightspeedXTokenRequest {
	if (json == null) return json;
	return {
		'domainPrefix': json['domainPrefix'],
		'accessToken': json['accessToken'],
	};
}
export function CreateConnectionLightspeedXTokenRequestToJSON(value?: CreateConnectionLightspeedXTokenRequest | null): any {
	if (value == null) return value;
	return {
		'domainPrefix': value.domainPrefix,
		'accessToken': value.accessToken,
	};
}
