import { GetWholesaleProfileResponseData, GetWholesaleProfileResponseDataFromJSON, GetWholesaleProfileResponseDataToJSON } from './GetWholesaleProfileResponseData.ts';
export interface GetWholesaleProfileResponse {
	data: GetWholesaleProfileResponseData;
}
export function GetWholesaleProfileResponseFromJSON(json: any): GetWholesaleProfileResponse {
	return GetWholesaleProfileResponseFromJSONTyped(json, false);
}
export function GetWholesaleProfileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleProfileResponse {
	if (json == null) return json;
	return {
		'data': GetWholesaleProfileResponseDataFromJSON(json['data']),
	};
}
export function GetWholesaleProfileResponseToJSON(value?: GetWholesaleProfileResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWholesaleProfileResponseDataToJSON(value.data),
	};
}
