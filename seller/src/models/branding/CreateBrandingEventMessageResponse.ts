import { CreateBrandingEventMessageResponseData, CreateBrandingEventMessageResponseDataFromJSON, CreateBrandingEventMessageResponseDataToJSON } from './CreateBrandingEventMessageResponseData.ts';
export interface CreateBrandingEventMessageResponse {
	data: CreateBrandingEventMessageResponseData;
}
export function CreateBrandingEventMessageResponseFromJSON(json: any): CreateBrandingEventMessageResponse {
	return CreateBrandingEventMessageResponseFromJSONTyped(json, false);
}
export function CreateBrandingEventMessageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventMessageResponse {
	if (json == null) return json;
	return {
		'data': CreateBrandingEventMessageResponseDataFromJSON(json['data']),
	};
}
export function CreateBrandingEventMessageResponseToJSON(value?: CreateBrandingEventMessageResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBrandingEventMessageResponseDataToJSON(value.data),
	};
}
