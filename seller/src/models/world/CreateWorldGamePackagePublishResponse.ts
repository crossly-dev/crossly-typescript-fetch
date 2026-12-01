import { CreateWorldGamePackagePublishResponseData, CreateWorldGamePackagePublishResponseDataFromJSON, CreateWorldGamePackagePublishResponseDataToJSON } from './CreateWorldGamePackagePublishResponseData.ts';
export interface CreateWorldGamePackagePublishResponse {
	data: CreateWorldGamePackagePublishResponseData;
}
export function CreateWorldGamePackagePublishResponseFromJSON(json: any): CreateWorldGamePackagePublishResponse {
	return CreateWorldGamePackagePublishResponseFromJSONTyped(json, false);
}
export function CreateWorldGamePackagePublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackagePublishResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldGamePackagePublishResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldGamePackagePublishResponseToJSON(value?: CreateWorldGamePackagePublishResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldGamePackagePublishResponseDataToJSON(value.data),
	};
}
