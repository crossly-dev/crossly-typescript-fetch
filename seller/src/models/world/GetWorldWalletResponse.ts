import { GetWorldWalletResponseData, GetWorldWalletResponseDataFromJSON, GetWorldWalletResponseDataToJSON } from './GetWorldWalletResponseData.ts';
export interface GetWorldWalletResponse {
	data: GetWorldWalletResponseData;
}
export function GetWorldWalletResponseFromJSON(json: any): GetWorldWalletResponse {
	return GetWorldWalletResponseFromJSONTyped(json, false);
}
export function GetWorldWalletResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldWalletResponse {
	if (json == null) return json;
	return {
		'data': GetWorldWalletResponseDataFromJSON(json['data']),
	};
}
export function GetWorldWalletResponseToJSON(value?: GetWorldWalletResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldWalletResponseDataToJSON(value.data),
	};
}
