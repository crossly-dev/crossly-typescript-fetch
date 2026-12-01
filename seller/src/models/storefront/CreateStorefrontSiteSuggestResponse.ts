import { CreateStorefrontSiteSuggestResponseData, CreateStorefrontSiteSuggestResponseDataFromJSON, CreateStorefrontSiteSuggestResponseDataToJSON } from './CreateStorefrontSiteSuggestResponseData.ts';
export interface CreateStorefrontSiteSuggestResponse {
	data: CreateStorefrontSiteSuggestResponseData;
}
export function CreateStorefrontSiteSuggestResponseFromJSON(json: any): CreateStorefrontSiteSuggestResponse {
	return CreateStorefrontSiteSuggestResponseFromJSONTyped(json, false);
}
export function CreateStorefrontSiteSuggestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSiteSuggestResponse {
	if (json == null) return json;
	return {
		'data': CreateStorefrontSiteSuggestResponseDataFromJSON(json['data']),
	};
}
export function CreateStorefrontSiteSuggestResponseToJSON(value?: CreateStorefrontSiteSuggestResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateStorefrontSiteSuggestResponseDataToJSON(value.data),
	};
}
