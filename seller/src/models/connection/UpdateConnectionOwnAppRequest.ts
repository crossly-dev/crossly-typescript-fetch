export interface UpdateConnectionOwnAppRequest {
	clientId: string;
	clientSecret?: string;
	params?: { [key: string]: string; };
	secretParams?: { [key: string]: string; };
}
export function UpdateConnectionOwnAppRequestFromJSON(json: any): UpdateConnectionOwnAppRequest {
	return UpdateConnectionOwnAppRequestFromJSONTyped(json, false);
}
export function UpdateConnectionOwnAppRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateConnectionOwnAppRequest {
	if (json == null) return json;
	return {
		'clientId': json['clientId'],
		'clientSecret': json['clientSecret'] ?? undefined,
		'params': json['params'] ?? undefined,
		'secretParams': json['secretParams'] ?? undefined,
	};
}
export function UpdateConnectionOwnAppRequestToJSON(value?: UpdateConnectionOwnAppRequest | null): any {
	if (value == null) return value;
	return {
		'clientId': value.clientId,
		'clientSecret': value.clientSecret,
		'params': value.params,
		'secretParams': value.secretParams,
	};
}
