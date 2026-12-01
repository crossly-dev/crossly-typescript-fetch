import { CreateWorldGamePackageVersionSubmitResponseData, CreateWorldGamePackageVersionSubmitResponseDataFromJSON, CreateWorldGamePackageVersionSubmitResponseDataToJSON } from './CreateWorldGamePackageVersionSubmitResponseData.ts';
export interface CreateWorldGamePackageVersionSubmitResponse {
	data: CreateWorldGamePackageVersionSubmitResponseData;
}
export function CreateWorldGamePackageVersionSubmitResponseFromJSON(json: any): CreateWorldGamePackageVersionSubmitResponse {
	return CreateWorldGamePackageVersionSubmitResponseFromJSONTyped(json, false);
}
export function CreateWorldGamePackageVersionSubmitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageVersionSubmitResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldGamePackageVersionSubmitResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldGamePackageVersionSubmitResponseToJSON(value?: CreateWorldGamePackageVersionSubmitResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldGamePackageVersionSubmitResponseDataToJSON(value.data),
	};
}
