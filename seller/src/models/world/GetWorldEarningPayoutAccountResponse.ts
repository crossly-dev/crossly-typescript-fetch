import { GetWorldEarningPayoutAccountResponseData, GetWorldEarningPayoutAccountResponseDataFromJSON, GetWorldEarningPayoutAccountResponseDataToJSON } from './GetWorldEarningPayoutAccountResponseData.ts';
export interface GetWorldEarningPayoutAccountResponse {
	data: GetWorldEarningPayoutAccountResponseData;
}
export function GetWorldEarningPayoutAccountResponseFromJSON(json: any): GetWorldEarningPayoutAccountResponse {
	return GetWorldEarningPayoutAccountResponseFromJSONTyped(json, false);
}
export function GetWorldEarningPayoutAccountResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldEarningPayoutAccountResponse {
	if (json == null) return json;
	return {
		'data': GetWorldEarningPayoutAccountResponseDataFromJSON(json['data']),
	};
}
export function GetWorldEarningPayoutAccountResponseToJSON(value?: GetWorldEarningPayoutAccountResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldEarningPayoutAccountResponseDataToJSON(value.data),
	};
}
