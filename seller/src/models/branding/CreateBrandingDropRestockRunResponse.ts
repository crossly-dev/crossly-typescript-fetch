import { CreateBrandingDropRestockRunResponseData, CreateBrandingDropRestockRunResponseDataFromJSON, CreateBrandingDropRestockRunResponseDataToJSON } from './CreateBrandingDropRestockRunResponseData.ts';
export interface CreateBrandingDropRestockRunResponse {
	data: CreateBrandingDropRestockRunResponseData;
}
export function CreateBrandingDropRestockRunResponseFromJSON(json: any): CreateBrandingDropRestockRunResponse {
	return CreateBrandingDropRestockRunResponseFromJSONTyped(json, false);
}
export function CreateBrandingDropRestockRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropRestockRunResponse {
	if (json == null) return json;
	return {
		'data': CreateBrandingDropRestockRunResponseDataFromJSON(json['data']),
	};
}
export function CreateBrandingDropRestockRunResponseToJSON(value?: CreateBrandingDropRestockRunResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBrandingDropRestockRunResponseDataToJSON(value.data),
	};
}
