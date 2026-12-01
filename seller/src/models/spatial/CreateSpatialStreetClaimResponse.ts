import { CreateSpatialStreetClaimResponseData, CreateSpatialStreetClaimResponseDataFromJSON, CreateSpatialStreetClaimResponseDataToJSON } from './CreateSpatialStreetClaimResponseData.ts';
export interface CreateSpatialStreetClaimResponse {
	data: CreateSpatialStreetClaimResponseData;
}
export function CreateSpatialStreetClaimResponseFromJSON(json: any): CreateSpatialStreetClaimResponse {
	return CreateSpatialStreetClaimResponseFromJSONTyped(json, false);
}
export function CreateSpatialStreetClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetClaimResponse {
	if (json == null) return json;
	return {
		'data': CreateSpatialStreetClaimResponseDataFromJSON(json['data']),
	};
}
export function CreateSpatialStreetClaimResponseToJSON(value?: CreateSpatialStreetClaimResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateSpatialStreetClaimResponseDataToJSON(value.data),
	};
}
