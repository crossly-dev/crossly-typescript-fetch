import { DeleteBrandingDropResponseData, DeleteBrandingDropResponseDataFromJSON, DeleteBrandingDropResponseDataToJSON } from './DeleteBrandingDropResponseData.ts';
export interface DeleteBrandingDropResponse {
	data: DeleteBrandingDropResponseData;
}
export function DeleteBrandingDropResponseFromJSON(json: any): DeleteBrandingDropResponse {
	return DeleteBrandingDropResponseFromJSONTyped(json, false);
}
export function DeleteBrandingDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteBrandingDropResponse {
	if (json == null) return json;
	return {
		'data': DeleteBrandingDropResponseDataFromJSON(json['data']),
	};
}
export function DeleteBrandingDropResponseToJSON(value?: DeleteBrandingDropResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteBrandingDropResponseDataToJSON(value.data),
	};
}
