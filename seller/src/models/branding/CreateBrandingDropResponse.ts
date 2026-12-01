import { CreateBrandingDropResponseData, CreateBrandingDropResponseDataFromJSON, CreateBrandingDropResponseDataToJSON } from './CreateBrandingDropResponseData.ts';
export interface CreateBrandingDropResponse {
	data: CreateBrandingDropResponseData;
}
export function CreateBrandingDropResponseFromJSON(json: any): CreateBrandingDropResponse {
	return CreateBrandingDropResponseFromJSONTyped(json, false);
}
export function CreateBrandingDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropResponse {
	if (json == null) return json;
	return {
		'data': CreateBrandingDropResponseDataFromJSON(json['data']),
	};
}
export function CreateBrandingDropResponseToJSON(value?: CreateBrandingDropResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBrandingDropResponseDataToJSON(value.data),
	};
}
