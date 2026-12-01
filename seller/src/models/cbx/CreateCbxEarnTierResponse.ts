import { CreateCbxEarnTierResponseData, CreateCbxEarnTierResponseDataFromJSON, CreateCbxEarnTierResponseDataToJSON } from './CreateCbxEarnTierResponseData.ts';
export interface CreateCbxEarnTierResponse {
	data: CreateCbxEarnTierResponseData;
}
export function CreateCbxEarnTierResponseFromJSON(json: any): CreateCbxEarnTierResponse {
	return CreateCbxEarnTierResponseFromJSONTyped(json, false);
}
export function CreateCbxEarnTierResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxEarnTierResponse {
	if (json == null) return json;
	return {
		'data': CreateCbxEarnTierResponseDataFromJSON(json['data']),
	};
}
export function CreateCbxEarnTierResponseToJSON(value?: CreateCbxEarnTierResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCbxEarnTierResponseDataToJSON(value.data),
	};
}
