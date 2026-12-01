import { GetPayoutWalletResponseData, GetPayoutWalletResponseDataFromJSON, GetPayoutWalletResponseDataToJSON } from './GetPayoutWalletResponseData.ts';
export interface GetPayoutWalletResponse {
	data: GetPayoutWalletResponseData;
}
export function GetPayoutWalletResponseFromJSON(json: any): GetPayoutWalletResponse {
	return GetPayoutWalletResponseFromJSONTyped(json, false);
}
export function GetPayoutWalletResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutWalletResponse {
	if (json == null) return json;
	return {
		'data': GetPayoutWalletResponseDataFromJSON(json['data']),
	};
}
export function GetPayoutWalletResponseToJSON(value?: GetPayoutWalletResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetPayoutWalletResponseDataToJSON(value.data),
	};
}
