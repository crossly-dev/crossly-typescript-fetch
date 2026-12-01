import { UpdateSpatialShopStaffWageResponseData, UpdateSpatialShopStaffWageResponseDataFromJSON, UpdateSpatialShopStaffWageResponseDataToJSON } from './UpdateSpatialShopStaffWageResponseData.ts';
export interface UpdateSpatialShopStaffWageResponse {
	data: UpdateSpatialShopStaffWageResponseData;
}
export function UpdateSpatialShopStaffWageResponseFromJSON(json: any): UpdateSpatialShopStaffWageResponse {
	return UpdateSpatialShopStaffWageResponseFromJSONTyped(json, false);
}
export function UpdateSpatialShopStaffWageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSpatialShopStaffWageResponse {
	if (json == null) return json;
	return {
		'data': UpdateSpatialShopStaffWageResponseDataFromJSON(json['data']),
	};
}
export function UpdateSpatialShopStaffWageResponseToJSON(value?: UpdateSpatialShopStaffWageResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateSpatialShopStaffWageResponseDataToJSON(value.data),
	};
}
