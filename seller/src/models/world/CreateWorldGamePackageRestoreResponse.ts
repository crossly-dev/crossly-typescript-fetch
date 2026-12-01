import { CreateWorldGamePackageRestoreResponseData, CreateWorldGamePackageRestoreResponseDataFromJSON, CreateWorldGamePackageRestoreResponseDataToJSON } from './CreateWorldGamePackageRestoreResponseData.ts';
export interface CreateWorldGamePackageRestoreResponse {
	data: CreateWorldGamePackageRestoreResponseData;
}
export function CreateWorldGamePackageRestoreResponseFromJSON(json: any): CreateWorldGamePackageRestoreResponse {
	return CreateWorldGamePackageRestoreResponseFromJSONTyped(json, false);
}
export function CreateWorldGamePackageRestoreResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageRestoreResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldGamePackageRestoreResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldGamePackageRestoreResponseToJSON(value?: CreateWorldGamePackageRestoreResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldGamePackageRestoreResponseDataToJSON(value.data),
	};
}
