import { exists } from '../../runtime.ts';
import { GetStoreCreditCustomerByHandleResponseDataAccount, GetStoreCreditCustomerByHandleResponseDataAccountFromJSON, GetStoreCreditCustomerByHandleResponseDataAccountToJSON } from './GetStoreCreditCustomerByHandleResponseDataAccount.ts';
export interface GetStoreCreditCustomerResponse {
	data?: GetStoreCreditCustomerByHandleResponseDataAccount | null;
}
export function GetStoreCreditCustomerResponseFromJSON(json: any): GetStoreCreditCustomerResponse {
	return GetStoreCreditCustomerResponseFromJSONTyped(json, false);
}
export function GetStoreCreditCustomerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditCustomerResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetStoreCreditCustomerByHandleResponseDataAccountFromJSON(json['data']),
	};
}
export function GetStoreCreditCustomerResponseToJSON(value?: GetStoreCreditCustomerResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStoreCreditCustomerByHandleResponseDataAccountToJSON(value.data),
	};
}
