import { GetWorldManageLedgerResponseData, GetWorldManageLedgerResponseDataFromJSON, GetWorldManageLedgerResponseDataToJSON } from './GetWorldManageLedgerResponseData.ts';
export interface GetWorldManageLedgerResponse {
	data: GetWorldManageLedgerResponseData;
}
export function GetWorldManageLedgerResponseFromJSON(json: any): GetWorldManageLedgerResponse {
	return GetWorldManageLedgerResponseFromJSONTyped(json, false);
}
export function GetWorldManageLedgerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageLedgerResponse {
	if (json == null) return json;
	return {
		'data': GetWorldManageLedgerResponseDataFromJSON(json['data']),
	};
}
export function GetWorldManageLedgerResponseToJSON(value?: GetWorldManageLedgerResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetWorldManageLedgerResponseDataToJSON(value.data),
	};
}
