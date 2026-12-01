import { GetSpatialShopStaffResponseData, GetSpatialShopStaffResponseDataFromJSON, GetSpatialShopStaffResponseDataToJSON } from './GetSpatialShopStaffResponseData.ts';
export interface GetSpatialShopStaffResponse {
	data: GetSpatialShopStaffResponseData;
}
export function GetSpatialShopStaffResponseFromJSON(json: any): GetSpatialShopStaffResponse {
	return GetSpatialShopStaffResponseFromJSONTyped(json, false);
}
export function GetSpatialShopStaffResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialShopStaffResponse {
	if (json == null) return json;
	return {
		'data': GetSpatialShopStaffResponseDataFromJSON(json['data']),
	};
}
export function GetSpatialShopStaffResponseToJSON(value?: GetSpatialShopStaffResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetSpatialShopStaffResponseDataToJSON(value.data),
	};
}
