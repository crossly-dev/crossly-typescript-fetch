import { CreateToolboxAssetUseResponseData, CreateToolboxAssetUseResponseDataFromJSON, CreateToolboxAssetUseResponseDataToJSON } from './CreateToolboxAssetUseResponseData.ts';
export interface CreateToolboxAssetUseResponse {
	data: CreateToolboxAssetUseResponseData;
}
export function CreateToolboxAssetUseResponseFromJSON(json: any): CreateToolboxAssetUseResponse {
	return CreateToolboxAssetUseResponseFromJSONTyped(json, false);
}
export function CreateToolboxAssetUseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetUseResponse {
	if (json == null) return json;
	return {
		'data': CreateToolboxAssetUseResponseDataFromJSON(json['data']),
	};
}
export function CreateToolboxAssetUseResponseToJSON(value?: CreateToolboxAssetUseResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateToolboxAssetUseResponseDataToJSON(value.data),
	};
}
