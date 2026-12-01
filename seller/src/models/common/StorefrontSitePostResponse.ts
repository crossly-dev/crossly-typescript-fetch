import { StorefrontSitePostResponseData, StorefrontSitePostResponseDataFromJSON, StorefrontSitePostResponseDataToJSON } from './StorefrontSitePostResponseData.ts';
export interface StorefrontSitePostResponse {
	data: StorefrontSitePostResponseData;
}
export function StorefrontSitePostResponseFromJSON(json: any): StorefrontSitePostResponse {
	return StorefrontSitePostResponseFromJSONTyped(json, false);
}
export function StorefrontSitePostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontSitePostResponse {
	if (json == null) return json;
	return {
		'data': StorefrontSitePostResponseDataFromJSON(json['data']),
	};
}
export function StorefrontSitePostResponseToJSON(value?: StorefrontSitePostResponse | null): any {
	if (value == null) return value;
	return {
		'data': StorefrontSitePostResponseDataToJSON(value.data),
	};
}
