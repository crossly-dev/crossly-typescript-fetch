import { CreateWorldPackageToolboxResponseData, CreateWorldPackageToolboxResponseDataFromJSON, CreateWorldPackageToolboxResponseDataToJSON } from './CreateWorldPackageToolboxResponseData.ts';
export interface CreateWorldPackageToolboxResponse {
	data: CreateWorldPackageToolboxResponseData;
}
export function CreateWorldPackageToolboxResponseFromJSON(json: any): CreateWorldPackageToolboxResponse {
	return CreateWorldPackageToolboxResponseFromJSONTyped(json, false);
}
export function CreateWorldPackageToolboxResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageToolboxResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldPackageToolboxResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldPackageToolboxResponseToJSON(value?: CreateWorldPackageToolboxResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldPackageToolboxResponseDataToJSON(value.data),
	};
}
