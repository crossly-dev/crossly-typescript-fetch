import { GetWorldFitValueResponseData, GetWorldFitValueResponseDataFromJSON, GetWorldFitValueResponseDataToJSON } from './GetWorldFitValueResponseData.ts';
export interface GetWorldFitValueResponse {
	data: GetWorldFitValueResponseData;
}
export function GetWorldFitValueResponseFromJSON(json: any): GetWorldFitValueResponse {
	return GetWorldFitValueResponseFromJSONTyped(json, false);
}
export function GetWorldFitValueResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFitValueResponse {
	if (json == null) return json;
	return {
		'data': GetWorldFitValueResponseDataFromJSON(json['data']),
	};
}
export function GetWorldFitValueResponseToJSON(value?: GetWorldFitValueResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldFitValueResponseDataToJSON(value.data),
	};
}
