import { GetWorldPlazaResponseData, GetWorldPlazaResponseDataFromJSON, GetWorldPlazaResponseDataToJSON } from './GetWorldPlazaResponseData.ts';
export interface GetWorldPlazaResponse {
	data: GetWorldPlazaResponseData;
}
export function GetWorldPlazaResponseFromJSON(json: any): GetWorldPlazaResponse {
	return GetWorldPlazaResponseFromJSONTyped(json, false);
}
export function GetWorldPlazaResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPlazaResponse {
	if (json == null) return json;
	return {
		'data': GetWorldPlazaResponseDataFromJSON(json['data']),
	};
}
export function GetWorldPlazaResponseToJSON(value?: GetWorldPlazaResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldPlazaResponseDataToJSON(value.data),
	};
}
