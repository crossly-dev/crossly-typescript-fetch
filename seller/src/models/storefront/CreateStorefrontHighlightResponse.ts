import { CreateStorefrontHighlightResponseData, CreateStorefrontHighlightResponseDataFromJSON, CreateStorefrontHighlightResponseDataToJSON } from './CreateStorefrontHighlightResponseData.ts';
export interface CreateStorefrontHighlightResponse {
	data: CreateStorefrontHighlightResponseData;
}
export function CreateStorefrontHighlightResponseFromJSON(json: any): CreateStorefrontHighlightResponse {
	return CreateStorefrontHighlightResponseFromJSONTyped(json, false);
}
export function CreateStorefrontHighlightResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontHighlightResponse {
	if (json == null) return json;
	return {
		'data': CreateStorefrontHighlightResponseDataFromJSON(json['data']),
	};
}
export function CreateStorefrontHighlightResponseToJSON(value?: CreateStorefrontHighlightResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateStorefrontHighlightResponseDataToJSON(value.data),
	};
}
