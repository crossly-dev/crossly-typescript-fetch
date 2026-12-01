export interface CreateBrandingEventMessageResponseData {
	recipients: number;
}
export function CreateBrandingEventMessageResponseDataFromJSON(json: any): CreateBrandingEventMessageResponseData {
	return CreateBrandingEventMessageResponseDataFromJSONTyped(json, false);
}
export function CreateBrandingEventMessageResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventMessageResponseData {
	if (json == null) return json;
	return {
		'recipients': json['recipients'],
	};
}
export function CreateBrandingEventMessageResponseDataToJSON(value?: CreateBrandingEventMessageResponseData | null): any {
	if (value == null) return value;
	return {
		'recipients': value.recipients,
	};
}
