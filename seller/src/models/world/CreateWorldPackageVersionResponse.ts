import { CreateWorldPackageVersionResponseData, CreateWorldPackageVersionResponseDataFromJSON, CreateWorldPackageVersionResponseDataToJSON } from './CreateWorldPackageVersionResponseData.ts';
export interface CreateWorldPackageVersionResponse {
	data: CreateWorldPackageVersionResponseData;
}
export function CreateWorldPackageVersionResponseFromJSON(json: any): CreateWorldPackageVersionResponse {
	return CreateWorldPackageVersionResponseFromJSONTyped(json, false);
}
export function CreateWorldPackageVersionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageVersionResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldPackageVersionResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldPackageVersionResponseToJSON(value?: CreateWorldPackageVersionResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldPackageVersionResponseDataToJSON(value.data),
	};
}
