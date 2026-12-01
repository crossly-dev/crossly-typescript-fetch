import { CreateWorldGamePackageUnpublishResponseData, CreateWorldGamePackageUnpublishResponseDataFromJSON, CreateWorldGamePackageUnpublishResponseDataToJSON } from './CreateWorldGamePackageUnpublishResponseData.ts';
export interface CreateWorldGamePackageUnpublishResponse {
	data: CreateWorldGamePackageUnpublishResponseData;
}
export function CreateWorldGamePackageUnpublishResponseFromJSON(json: any): CreateWorldGamePackageUnpublishResponse {
	return CreateWorldGamePackageUnpublishResponseFromJSONTyped(json, false);
}
export function CreateWorldGamePackageUnpublishResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageUnpublishResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldGamePackageUnpublishResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldGamePackageUnpublishResponseToJSON(value?: CreateWorldGamePackageUnpublishResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldGamePackageUnpublishResponseDataToJSON(value.data),
	};
}
