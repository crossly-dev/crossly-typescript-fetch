export interface CreateEmailProviderTestRequest {
	to: string;
}
export function CreateEmailProviderTestRequestFromJSON(json: any): CreateEmailProviderTestRequest {
	return CreateEmailProviderTestRequestFromJSONTyped(json, false);
}
export function CreateEmailProviderTestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderTestRequest {
	if (json == null) return json;
	return {
		'to': json['to'],
	};
}
export function CreateEmailProviderTestRequestToJSON(value?: CreateEmailProviderTestRequest | null): any {
	if (value == null) return value;
	return {
		'to': value.to,
	};
}
