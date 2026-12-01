import { GetSpatialSpaceResponseDataSpaces, GetSpatialSpaceResponseDataSpacesFromJSON, GetSpatialSpaceResponseDataSpacesToJSON } from './GetSpatialSpaceResponseDataSpaces.ts';
import { GetSpatialSpaceResponseDataWarehouseUnits, GetSpatialSpaceResponseDataWarehouseUnitsFromJSON, GetSpatialSpaceResponseDataWarehouseUnitsToJSON } from './GetSpatialSpaceResponseDataWarehouseUnits.ts';
export interface GetSpatialSpaceResponseData {
	spaces: Array<GetSpatialSpaceResponseDataSpaces>;
	warehouseUnits: Array<GetSpatialSpaceResponseDataWarehouseUnits>;
}
export function GetSpatialSpaceResponseDataFromJSON(json: any): GetSpatialSpaceResponseData {
	return GetSpatialSpaceResponseDataFromJSONTyped(json, false);
}
export function GetSpatialSpaceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialSpaceResponseData {
	if (json == null) return json;
	return {
		'spaces': ((json['spaces'] as Array<any>).map(GetSpatialSpaceResponseDataSpacesFromJSON)),
		'warehouseUnits': ((json['warehouseUnits'] as Array<any>).map(GetSpatialSpaceResponseDataWarehouseUnitsFromJSON)),
	};
}
export function GetSpatialSpaceResponseDataToJSON(value?: GetSpatialSpaceResponseData | null): any {
	if (value == null) return value;
	return {
		'spaces': ((value.spaces as Array<any>).map(GetSpatialSpaceResponseDataSpacesToJSON)),
		'warehouseUnits': ((value.warehouseUnits as Array<any>).map(GetSpatialSpaceResponseDataWarehouseUnitsToJSON)),
	};
}
