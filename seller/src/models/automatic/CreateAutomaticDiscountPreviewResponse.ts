import { CreateAutomaticDiscountPreviewResponseData, CreateAutomaticDiscountPreviewResponseDataFromJSON, CreateAutomaticDiscountPreviewResponseDataToJSON } from './CreateAutomaticDiscountPreviewResponseData.ts';
export interface CreateAutomaticDiscountPreviewResponse {
	data: CreateAutomaticDiscountPreviewResponseData;
}
export function CreateAutomaticDiscountPreviewResponseFromJSON(json: any): CreateAutomaticDiscountPreviewResponse {
	return CreateAutomaticDiscountPreviewResponseFromJSONTyped(json, false);
}
export function CreateAutomaticDiscountPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountPreviewResponse {
	if (json == null) return json;
	return {
		'data': CreateAutomaticDiscountPreviewResponseDataFromJSON(json['data']),
	};
}
export function CreateAutomaticDiscountPreviewResponseToJSON(value?: CreateAutomaticDiscountPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateAutomaticDiscountPreviewResponseDataToJSON(value.data),
	};
}
