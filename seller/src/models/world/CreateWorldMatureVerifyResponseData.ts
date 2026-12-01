export interface CreateWorldMatureVerifyResponseData {
	alreadyVerified: boolean;
	verificationId?: string;
	clientSecret?: string | null;
	url?: string | null;
}
export function CreateWorldMatureVerifyResponseDataFromJSON(json: any): CreateWorldMatureVerifyResponseData {
	return CreateWorldMatureVerifyResponseDataFromJSONTyped(json, false);
}
export function CreateWorldMatureVerifyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldMatureVerifyResponseData {
	if (json == null) return json;
	return {
		'alreadyVerified': json['alreadyVerified'],
		'verificationId': json['verificationId'] ?? undefined,
		'clientSecret': json['clientSecret'] ?? undefined,
		'url': json['url'] ?? undefined,
	};
}
export function CreateWorldMatureVerifyResponseDataToJSON(value?: CreateWorldMatureVerifyResponseData | null): any {
	if (value == null) return value;
	return {
		'alreadyVerified': value.alreadyVerified,
		'verificationId': value.verificationId,
		'clientSecret': value.clientSecret,
		'url': value.url,
	};
}
