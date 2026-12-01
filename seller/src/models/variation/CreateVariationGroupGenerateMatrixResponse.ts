import { CreateVariationGroupGenerateMatrixResponseData, CreateVariationGroupGenerateMatrixResponseDataFromJSON, CreateVariationGroupGenerateMatrixResponseDataToJSON } from './CreateVariationGroupGenerateMatrixResponseData.ts';
export interface CreateVariationGroupGenerateMatrixResponse {
	data: CreateVariationGroupGenerateMatrixResponseData;
}
export function CreateVariationGroupGenerateMatrixResponseFromJSON(json: any): CreateVariationGroupGenerateMatrixResponse {
	return CreateVariationGroupGenerateMatrixResponseFromJSONTyped(json, false);
}
export function CreateVariationGroupGenerateMatrixResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupGenerateMatrixResponse {
	if (json == null) return json;
	return {
		'data': CreateVariationGroupGenerateMatrixResponseDataFromJSON(json['data']),
	};
}
export function CreateVariationGroupGenerateMatrixResponseToJSON(value?: CreateVariationGroupGenerateMatrixResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateVariationGroupGenerateMatrixResponseDataToJSON(value.data),
	};
}
