import { DeleteSkuPresetResponse, DeleteSkuPresetResponseFromJSON, DeleteSkuPresetResponseToJSON } from '../sku/DeleteSkuPresetResponse.ts';
export interface DeleteStoryResponse {
	data: DeleteSkuPresetResponse;
}
export function DeleteStoryResponseFromJSON(json: any): DeleteStoryResponse {
	return DeleteStoryResponseFromJSONTyped(json, false);
}
export function DeleteStoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteStoryResponse {
	if (json == null) return json;
	return {
		'data': DeleteSkuPresetResponseFromJSON(json['data']),
	};
}
export function DeleteStoryResponseToJSON(value?: DeleteStoryResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteSkuPresetResponseToJSON(value.data),
	};
}
