import { CreateStoreCreditResponseDataEntry, CreateStoreCreditResponseDataEntryFromJSON, CreateStoreCreditResponseDataEntryToJSON } from './CreateStoreCreditResponseDataEntry.ts';
import { ListStoreCreditItem, ListStoreCreditItemFromJSON, ListStoreCreditItemToJSON } from './ListStoreCreditItem.ts';
export interface GetStoreCreditAccountResponseData {
	account: ListStoreCreditItem;
	entries: Array<CreateStoreCreditResponseDataEntry>;
}
export function GetStoreCreditAccountResponseDataFromJSON(json: any): GetStoreCreditAccountResponseData {
	return GetStoreCreditAccountResponseDataFromJSONTyped(json, false);
}
export function GetStoreCreditAccountResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreCreditAccountResponseData {
	if (json == null) return json;
	return {
		'account': ListStoreCreditItemFromJSON(json['account']),
		'entries': ((json['entries'] as Array<any>).map(CreateStoreCreditResponseDataEntryFromJSON)),
	};
}
export function GetStoreCreditAccountResponseDataToJSON(value?: GetStoreCreditAccountResponseData | null): any {
	if (value == null) return value;
	return {
		'account': ListStoreCreditItemToJSON(value.account),
		'entries': ((value.entries as Array<any>).map(CreateStoreCreditResponseDataEntryToJSON)),
	};
}
