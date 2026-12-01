import { GetWorldPlaceBoardResponseData, GetWorldPlaceBoardResponseDataFromJSON, GetWorldPlaceBoardResponseDataToJSON } from './GetWorldPlaceBoardResponseData.ts';
export interface GetWorldPlaceBoardResponse {
	data: GetWorldPlaceBoardResponseData;
}
export function GetWorldPlaceBoardResponseFromJSON(json: any): GetWorldPlaceBoardResponse {
	return GetWorldPlaceBoardResponseFromJSONTyped(json, false);
}
export function GetWorldPlaceBoardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlaceBoardResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPlaceBoardResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPlaceBoardResponseToJSON(value?: GetWorldPlaceBoardResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPlaceBoardResponseDataToJSON(value.data),
	};
}
