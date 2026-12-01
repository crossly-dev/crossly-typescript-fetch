import { CreateCosmFusionResponseData, CreateCosmFusionResponseDataFromJSON, CreateCosmFusionResponseDataToJSON } from './CreateCosmFusionResponseData.ts';
export interface CreateCosmFusionResponse {
	data: CreateCosmFusionResponseData;
}
export function CreateCosmFusionResponseFromJSON(json: any): CreateCosmFusionResponse {
	return CreateCosmFusionResponseFromJSONTyped(json, false);
}
export function CreateCosmFusionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmFusionResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmFusionResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmFusionResponseToJSON(value?: CreateCosmFusionResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmFusionResponseDataToJSON(value.data),
	};
}
