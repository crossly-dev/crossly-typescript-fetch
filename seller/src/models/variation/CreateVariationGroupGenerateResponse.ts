import { CreateVariationGroupGenerateResponseData, CreateVariationGroupGenerateResponseDataFromJSON, CreateVariationGroupGenerateResponseDataToJSON } from './CreateVariationGroupGenerateResponseData.ts';
export interface CreateVariationGroupGenerateResponse {
	data: CreateVariationGroupGenerateResponseData;
}
export function CreateVariationGroupGenerateResponseFromJSON(json: any): CreateVariationGroupGenerateResponse {
	return CreateVariationGroupGenerateResponseFromJSONTyped(json, false);
}
export function CreateVariationGroupGenerateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateResponse {
	if (json == null) return json;
	return {
		'data': CreateVariationGroupGenerateResponseDataFromJSON(json['data']),
	};
}
export function CreateVariationGroupGenerateResponseToJSON(value?: CreateVariationGroupGenerateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateVariationGroupGenerateResponseDataToJSON(value.data),
	};
}
