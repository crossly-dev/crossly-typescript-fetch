import { UpdateWorldExperiencePlacePackageResponseData, UpdateWorldExperiencePlacePackageResponseDataFromJSON, UpdateWorldExperiencePlacePackageResponseDataToJSON } from './UpdateWorldExperiencePlacePackageResponseData.ts';
export interface UpdateWorldExperiencePlacePackageResponse {
	data: UpdateWorldExperiencePlacePackageResponseData;
}
export function UpdateWorldExperiencePlacePackageResponseFromJSON(json: any): UpdateWorldExperiencePlacePackageResponse {
	return UpdateWorldExperiencePlacePackageResponseFromJSONTyped(json, false);
}
export function UpdateWorldExperiencePlacePackageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlacePackageResponse {
	if (json == null) return json;
	return {
		'data': UpdateWorldExperiencePlacePackageResponseDataFromJSON(json['data']),
	};
}
export function UpdateWorldExperiencePlacePackageResponseToJSON(value?: UpdateWorldExperiencePlacePackageResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateWorldExperiencePlacePackageResponseDataToJSON(value.data),
	};
}
