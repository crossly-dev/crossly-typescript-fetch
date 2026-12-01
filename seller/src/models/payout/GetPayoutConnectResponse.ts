import { GetPayoutConnectResponseData, GetPayoutConnectResponseDataFromJSON, GetPayoutConnectResponseDataToJSON } from './GetPayoutConnectResponseData.ts';
export interface GetPayoutConnectResponse {
	data: GetPayoutConnectResponseData;
}
export function GetPayoutConnectResponseFromJSON(json: any): GetPayoutConnectResponse {
	return GetPayoutConnectResponseFromJSONTyped(json, false);
}
export function GetPayoutConnectResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutConnectResponse {
	if (json == null) return json;
	return {
		'data': GetPayoutConnectResponseDataFromJSON(json['data']),
	};
}
export function GetPayoutConnectResponseToJSON(value?: GetPayoutConnectResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetPayoutConnectResponseDataToJSON(value.data),
	};
}
