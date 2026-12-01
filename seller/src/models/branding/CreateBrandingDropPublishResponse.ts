import { CreateBrandingDropPublishResponseData, CreateBrandingDropPublishResponseDataFromJSON, CreateBrandingDropPublishResponseDataToJSON } from './CreateBrandingDropPublishResponseData.ts';
export interface CreateBrandingDropPublishResponse {
	data: CreateBrandingDropPublishResponseData;
}
export function CreateBrandingDropPublishResponseFromJSON(json: any): CreateBrandingDropPublishResponse {
	return CreateBrandingDropPublishResponseFromJSONTyped(json, false);
}
export function CreateBrandingDropPublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponse {
	if (json == null) return json;
	return {
		'data': CreateBrandingDropPublishResponseDataFromJSON(json['data']),
	};
}
export function CreateBrandingDropPublishResponseToJSON(value?: CreateBrandingDropPublishResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBrandingDropPublishResponseDataToJSON(value.data),
	};
}
