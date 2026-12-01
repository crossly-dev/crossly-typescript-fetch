export interface CreateGradingVerifyCertRequest {
	graderSlug: string;
	certNumber: string;
}
export function CreateGradingVerifyCertRequestFromJSON(json: any): CreateGradingVerifyCertRequest {
	return CreateGradingVerifyCertRequestFromJSONTyped(json, false);
}
export function CreateGradingVerifyCertRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGradingVerifyCertRequest {
	if (json == null) return json;
	return {
		'graderSlug': json['graderSlug'],
		'certNumber': json['certNumber'],
	};
}
export function CreateGradingVerifyCertRequestToJSON(value?: CreateGradingVerifyCertRequest | null): any {
	if (value == null) return value;
	return {
		'graderSlug': value.graderSlug,
		'certNumber': value.certNumber,
	};
}
