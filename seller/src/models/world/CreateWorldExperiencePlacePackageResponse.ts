import { CreateWorldExperiencePlacePackageResponseData, CreateWorldExperiencePlacePackageResponseDataFromJSON, CreateWorldExperiencePlacePackageResponseDataToJSON } from './CreateWorldExperiencePlacePackageResponseData.ts';
export interface CreateWorldExperiencePlacePackageResponse {
	data: CreateWorldExperiencePlacePackageResponseData;
}
export function CreateWorldExperiencePlacePackageResponseFromJSON(json: any): CreateWorldExperiencePlacePackageResponse {
	return CreateWorldExperiencePlacePackageResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlacePackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlacePackageResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlacePackageResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlacePackageResponseToJSON(value?: CreateWorldExperiencePlacePackageResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlacePackageResponseDataToJSON(value.data),
	};
}
