import { CreateSpatialStreetOwnedUpkeepResponseData, CreateSpatialStreetOwnedUpkeepResponseDataFromJSON, CreateSpatialStreetOwnedUpkeepResponseDataToJSON } from './CreateSpatialStreetOwnedUpkeepResponseData.ts';
export interface CreateSpatialStreetOwnedUpkeepResponse {
	data: CreateSpatialStreetOwnedUpkeepResponseData;
}
export function CreateSpatialStreetOwnedUpkeepResponseFromJSON(json: any): CreateSpatialStreetOwnedUpkeepResponse {
	return CreateSpatialStreetOwnedUpkeepResponseFromJSONTyped(json, false);
}
export function CreateSpatialStreetOwnedUpkeepResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetOwnedUpkeepResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialStreetOwnedUpkeepResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialStreetOwnedUpkeepResponseToJSON(value?: CreateSpatialStreetOwnedUpkeepResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialStreetOwnedUpkeepResponseDataToJSON(value.data),
	};
}
