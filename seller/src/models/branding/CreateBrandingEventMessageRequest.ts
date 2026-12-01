export interface CreateBrandingEventMessageRequest {
	body: string;
	audience?: CreateBrandingEventMessageRequestAudienceEnum;
}
export enum CreateBrandingEventMessageRequestAudienceEnum {
	All = 'all',
	Going = 'going',
	Ticketed = 'ticketed'
}
export function CreateBrandingEventMessageRequestFromJSON(json: any): CreateBrandingEventMessageRequest {
	return CreateBrandingEventMessageRequestFromJSONTyped(json, false);
}
export function CreateBrandingEventMessageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventMessageRequest {
	if (json == null) return json;
	return {
		'body': json['body'],
		'audience': json['audience'] ?? undefined,
	};
}
export function CreateBrandingEventMessageRequestToJSON(value?: CreateBrandingEventMessageRequest | null): any {
	if (value == null) return value;
	return {
		'body': value.body,
		'audience': value.audience,
	};
}
