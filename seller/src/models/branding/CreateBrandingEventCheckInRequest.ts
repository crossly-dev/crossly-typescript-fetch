export interface CreateBrandingEventCheckInRequest {
	qrToken: string;
}
export function CreateBrandingEventCheckInRequestFromJSON(json: any): CreateBrandingEventCheckInRequest {
	return CreateBrandingEventCheckInRequestFromJSONTyped(json, false);
}
export function CreateBrandingEventCheckInRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventCheckInRequest {
	if (json == null) return json;
	return {
		'qrToken': json['qrToken'],
	};
}
export function CreateBrandingEventCheckInRequestToJSON(value?: CreateBrandingEventCheckInRequest | null): any {
	if (value == null) return value;
	return {
		'qrToken': value.qrToken,
	};
}
