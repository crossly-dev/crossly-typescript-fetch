export interface CreateStorefrontTradeSitePublishRequest {
	label?: string | null;
}
export function CreateStorefrontTradeSitePublishRequestFromJSON(json: any): CreateStorefrontTradeSitePublishRequest {
	return CreateStorefrontTradeSitePublishRequestFromJSONTyped(json, false);
}
export function CreateStorefrontTradeSitePublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontTradeSitePublishRequest {
	if (json == null) return json;
	return {
		'label': json['label'] ?? undefined,
	};
}
export function CreateStorefrontTradeSitePublishRequestToJSON(value?: CreateStorefrontTradeSitePublishRequest | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
	};
}
