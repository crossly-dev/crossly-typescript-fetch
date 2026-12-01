import { GetWholesaleDropResponseData, GetWholesaleDropResponseDataFromJSON, GetWholesaleDropResponseDataToJSON } from './GetWholesaleDropResponseData.ts';
export interface GetWholesaleDropResponse {
	data: GetWholesaleDropResponseData;
}
export function GetWholesaleDropResponseFromJSON(json: any): GetWholesaleDropResponse {
	return GetWholesaleDropResponseFromJSONTyped(json, false);
}
export function GetWholesaleDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleDropResponse {
	if (json == null) return json;
	return {
		'data': GetWholesaleDropResponseDataFromJSON(json['data']),
	};
}
export function GetWholesaleDropResponseToJSON(value?: GetWholesaleDropResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWholesaleDropResponseDataToJSON(value.data),
	};
}
