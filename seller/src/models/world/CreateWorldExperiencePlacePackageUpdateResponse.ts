import { CreateWorldExperiencePlacePackageUpdateResponseData, CreateWorldExperiencePlacePackageUpdateResponseDataFromJSON, CreateWorldExperiencePlacePackageUpdateResponseDataToJSON } from './CreateWorldExperiencePlacePackageUpdateResponseData.ts';
export interface CreateWorldExperiencePlacePackageUpdateResponse {
	data: CreateWorldExperiencePlacePackageUpdateResponseData;
}
export function CreateWorldExperiencePlacePackageUpdateResponseFromJSON(json: any): CreateWorldExperiencePlacePackageUpdateResponse {
	return CreateWorldExperiencePlacePackageUpdateResponseFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlacePackageUpdateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlacePackageUpdateResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldExperiencePlacePackageUpdateResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldExperiencePlacePackageUpdateResponseToJSON(value?: CreateWorldExperiencePlacePackageUpdateResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldExperiencePlacePackageUpdateResponseDataToJSON(value.data),
	};
}
