import { CreateWorldGamePackageResponseData, CreateWorldGamePackageResponseDataFromJSON, CreateWorldGamePackageResponseDataToJSON } from './CreateWorldGamePackageResponseData.ts';
export interface CreateWorldGamePackageResponse {
	data: CreateWorldGamePackageResponseData;
}
export function CreateWorldGamePackageResponseFromJSON(json: any): CreateWorldGamePackageResponse {
	return CreateWorldGamePackageResponseFromJSONTyped(json, false);
}
export function CreateWorldGamePackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldGamePackageResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldGamePackageResponseToJSON(value?: CreateWorldGamePackageResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldGamePackageResponseDataToJSON(value.data),
	};
}
