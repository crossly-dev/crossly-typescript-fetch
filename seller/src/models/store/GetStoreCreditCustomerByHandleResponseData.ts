import { exists } from '../../runtime.ts';
import { GetStoreCreditCustomerByHandleResponseDataAccount, GetStoreCreditCustomerByHandleResponseDataAccountFromJSON, GetStoreCreditCustomerByHandleResponseDataAccountToJSON } from './GetStoreCreditCustomerByHandleResponseDataAccount.ts';
export interface GetStoreCreditCustomerByHandleResponseData {
	buyerId?: string | null;
	account?: GetStoreCreditCustomerByHandleResponseDataAccount | null;
}
export function GetStoreCreditCustomerByHandleResponseDataFromJSON(json: any): GetStoreCreditCustomerByHandleResponseData {
	return GetStoreCreditCustomerByHandleResponseDataFromJSONTyped(json, false);
}
export function GetStoreCreditCustomerByHandleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditCustomerByHandleResponseData {
	if (json == null) return json;
	return {
		'buyerId': json['buyerId'] ?? undefined,
		'account': !exists(json, 'account') ? undefined : GetStoreCreditCustomerByHandleResponseDataAccountFromJSON(json['account']),
	};
}
export function GetStoreCreditCustomerByHandleResponseDataToJSON(value?: GetStoreCreditCustomerByHandleResponseData | null): any {
	if (value == null) return value;
	return {
		'buyerId': value.buyerId,
		'account': GetStoreCreditCustomerByHandleResponseDataAccountToJSON(value.account),
	};
}
