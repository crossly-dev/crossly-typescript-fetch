import { GetStoreCreditCustomerByHandleResponseData, GetStoreCreditCustomerByHandleResponseDataFromJSON, GetStoreCreditCustomerByHandleResponseDataToJSON } from './GetStoreCreditCustomerByHandleResponseData.ts';
export interface GetStoreCreditCustomerByHandleResponse {
	data: GetStoreCreditCustomerByHandleResponseData;
}
export function GetStoreCreditCustomerByHandleResponseFromJSON(json: any): GetStoreCreditCustomerByHandleResponse {
	return GetStoreCreditCustomerByHandleResponseFromJSONTyped(json, false);
}
export function GetStoreCreditCustomerByHandleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditCustomerByHandleResponse {
	if (json == null) return json;
	return {
		'data': GetStoreCreditCustomerByHandleResponseDataFromJSON(json['data']),
	};
}
export function GetStoreCreditCustomerByHandleResponseToJSON(value?: GetStoreCreditCustomerByHandleResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStoreCreditCustomerByHandleResponseDataToJSON(value.data),
	};
}
