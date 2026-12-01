import { GetAiRoutingResponseImage, GetAiRoutingResponseImageFromJSON, GetAiRoutingResponseImageToJSON } from './GetAiRoutingResponseImage.ts';
export interface UpdateAiImageConfigResponse {
	success: boolean;
	image: GetAiRoutingResponseImage;
}
export function UpdateAiImageConfigResponseFromJSON(json: any): UpdateAiImageConfigResponse {
	return UpdateAiImageConfigResponseFromJSONTyped(json, false);
}
export function UpdateAiImageConfigResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiImageConfigResponse {
	if (json == null) return json;
	return {
		'success': json['success'],
		'image': GetAiRoutingResponseImageFromJSON(json['image']),
	};
}
export function UpdateAiImageConfigResponseToJSON(value?: UpdateAiImageConfigResponse | null): any {
	if (value == null) return value;
	return {
		'success': value.success,
		'image': GetAiRoutingResponseImageToJSON(value.image),
	};
}
