import { GetWorldFitStatResponseData, GetWorldFitStatResponseDataFromJSON, GetWorldFitStatResponseDataToJSON } from './GetWorldFitStatResponseData.ts';
export interface GetWorldFitStatResponse {
	data: GetWorldFitStatResponseData;
}
export function GetWorldFitStatResponseFromJSON(json: any): GetWorldFitStatResponse {
	return GetWorldFitStatResponseFromJSONTyped(json, false);
}
export function GetWorldFitStatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldFitStatResponse {
	if (json == null) return json;
	return {
		'data': GetWorldFitStatResponseDataFromJSON(json['data']),
	};
}
export function GetWorldFitStatResponseToJSON(value?: GetWorldFitStatResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldFitStatResponseDataToJSON(value.data),
	};
}
