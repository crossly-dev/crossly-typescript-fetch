import { CreateStorefrontSitePreviewResponseData, CreateStorefrontSitePreviewResponseDataFromJSON, CreateStorefrontSitePreviewResponseDataToJSON } from './CreateStorefrontSitePreviewResponseData.ts';
export interface CreateStorefrontSitePreviewResponse {
	data: CreateStorefrontSitePreviewResponseData;
}
export function CreateStorefrontSitePreviewResponseFromJSON(json: any): CreateStorefrontSitePreviewResponse {
	return CreateStorefrontSitePreviewResponseFromJSONTyped(json, false);
}
export function CreateStorefrontSitePreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponse {
	if (json == null) return json;
	return {
		'data': CreateStorefrontSitePreviewResponseDataFromJSON(json['data']),
	};
}
export function CreateStorefrontSitePreviewResponseToJSON(value?: CreateStorefrontSitePreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateStorefrontSitePreviewResponseDataToJSON(value.data),
	};
}
