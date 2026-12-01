import { CreateSpatialShopStaffPayResponseData, CreateSpatialShopStaffPayResponseDataFromJSON, CreateSpatialShopStaffPayResponseDataToJSON } from './CreateSpatialShopStaffPayResponseData.ts';
export interface CreateSpatialShopStaffPayResponse {
	data: CreateSpatialShopStaffPayResponseData;
}
export function CreateSpatialShopStaffPayResponseFromJSON(json: any): CreateSpatialShopStaffPayResponse {
	return CreateSpatialShopStaffPayResponseFromJSONTyped(json, false);
}
export function CreateSpatialShopStaffPayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialShopStaffPayResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialShopStaffPayResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialShopStaffPayResponseToJSON(value?: CreateSpatialShopStaffPayResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialShopStaffPayResponseDataToJSON(value.data),
	};
}
