import { GetWorldNeighbourhoodClaimResponseData, GetWorldNeighbourhoodClaimResponseDataFromJSON, GetWorldNeighbourhoodClaimResponseDataToJSON } from './GetWorldNeighbourhoodClaimResponseData.ts';
export interface GetWorldNeighbourhoodClaimResponse {
	data: GetWorldNeighbourhoodClaimResponseData;
}
export function GetWorldNeighbourhoodClaimResponseFromJSON(json: any): GetWorldNeighbourhoodClaimResponse {
	return GetWorldNeighbourhoodClaimResponseFromJSONTyped(json, false);
}
export function GetWorldNeighbourhoodClaimResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldNeighbourhoodClaimResponse {
	if (json == null) return json;
	return {
		'data': GetWorldNeighbourhoodClaimResponseDataFromJSON(json['data']),
	};
}
export function GetWorldNeighbourhoodClaimResponseToJSON(value?: GetWorldNeighbourhoodClaimResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldNeighbourhoodClaimResponseDataToJSON(value.data),
	};
}
