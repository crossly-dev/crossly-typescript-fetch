import { GetWorldJobResponseData, GetWorldJobResponseDataFromJSON, GetWorldJobResponseDataToJSON } from './GetWorldJobResponseData.ts';
export interface GetWorldJobResponse {
	data: GetWorldJobResponseData;
}
export function GetWorldJobResponseFromJSON(json: any): GetWorldJobResponse {
	return GetWorldJobResponseFromJSONTyped(json, false);
}
export function GetWorldJobResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldJobResponse {
	if (json == null) return json;
	return {
		'data': GetWorldJobResponseDataFromJSON(json['data']),
	};
}
export function GetWorldJobResponseToJSON(value?: GetWorldJobResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldJobResponseDataToJSON(value.data),
	};
}
