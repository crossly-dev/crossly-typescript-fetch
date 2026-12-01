import { GetAdOffsiteResponseData, GetAdOffsiteResponseDataFromJSON, GetAdOffsiteResponseDataToJSON } from './GetAdOffsiteResponseData.ts';
export interface GetAdOffsiteResponse {
	data: GetAdOffsiteResponseData;
}
export function GetAdOffsiteResponseFromJSON(json: any): GetAdOffsiteResponse {
	return GetAdOffsiteResponseFromJSONTyped(json, false);
}
export function GetAdOffsiteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAdOffsiteResponse {
	if (json == null) return json;
	return {
		'data': GetAdOffsiteResponseDataFromJSON(json['data']),
	};
}
export function GetAdOffsiteResponseToJSON(value?: GetAdOffsiteResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAdOffsiteResponseDataToJSON(value.data),
	};
}
