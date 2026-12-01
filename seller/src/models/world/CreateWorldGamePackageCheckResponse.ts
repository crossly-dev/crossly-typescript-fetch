import { CreateWorldGamePackageCheckResponseData, CreateWorldGamePackageCheckResponseDataFromJSON, CreateWorldGamePackageCheckResponseDataToJSON } from './CreateWorldGamePackageCheckResponseData.ts';
export interface CreateWorldGamePackageCheckResponse {
	data: CreateWorldGamePackageCheckResponseData;
}
export function CreateWorldGamePackageCheckResponseFromJSON(json: any): CreateWorldGamePackageCheckResponse {
	return CreateWorldGamePackageCheckResponseFromJSONTyped(json, false);
}
export function CreateWorldGamePackageCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageCheckResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldGamePackageCheckResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldGamePackageCheckResponseToJSON(value?: CreateWorldGamePackageCheckResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldGamePackageCheckResponseDataToJSON(value.data),
	};
}
