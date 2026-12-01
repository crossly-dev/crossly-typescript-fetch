import { DeleteWorldGamePackageResponseData, DeleteWorldGamePackageResponseDataFromJSON, DeleteWorldGamePackageResponseDataToJSON } from './DeleteWorldGamePackageResponseData.ts';
export interface DeleteWorldGamePackageResponse {
	data: DeleteWorldGamePackageResponseData;
}
export function DeleteWorldGamePackageResponseFromJSON(json: any): DeleteWorldGamePackageResponse {
	return DeleteWorldGamePackageResponseFromJSONTyped(json, false);
}
export function DeleteWorldGamePackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldGamePackageResponse {
	if (json == null) return json;
	return {
		'data': DeleteWorldGamePackageResponseDataFromJSON(json['data']),
	};
}
export function DeleteWorldGamePackageResponseToJSON(value?: DeleteWorldGamePackageResponse | null): any {
	if (value == null) return value;
	return {
		'data': DeleteWorldGamePackageResponseDataToJSON(value.data),
	};
}
