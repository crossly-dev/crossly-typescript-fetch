import { CreateStorefrontSiteResolveResponseData, CreateStorefrontSiteResolveResponseDataFromJSON, CreateStorefrontSiteResolveResponseDataToJSON } from './CreateStorefrontSiteResolveResponseData.ts';
export interface CreateStorefrontSiteResolveResponse {
	data: CreateStorefrontSiteResolveResponseData;
}
export function CreateStorefrontSiteResolveResponseFromJSON(json: any): CreateStorefrontSiteResolveResponse {
	return CreateStorefrontSiteResolveResponseFromJSONTyped(json, false);
}
export function CreateStorefrontSiteResolveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSiteResolveResponse {
	if (json == null) return json;
	return {
		'data': CreateStorefrontSiteResolveResponseDataFromJSON(json['data']),
	};
}
export function CreateStorefrontSiteResolveResponseToJSON(value?: CreateStorefrontSiteResolveResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateStorefrontSiteResolveResponseDataToJSON(value.data),
	};
}
