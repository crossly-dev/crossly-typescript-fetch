import { GetVaultMarketProofOfReserveByDayResponse, GetVaultMarketProofOfReserveByDayResponseFromJSON, GetVaultMarketProofOfReserveByDayResponseToJSON } from './GetVaultMarketProofOfReserveByDayResponse.ts';
import { GetVaultMarketProofOfReserveMeResponseEntries, GetVaultMarketProofOfReserveMeResponseEntriesFromJSON, GetVaultMarketProofOfReserveMeResponseEntriesToJSON } from './GetVaultMarketProofOfReserveMeResponseEntries.ts';
export interface GetVaultMarketProofOfReserveMeResponse {
	snapshot: GetVaultMarketProofOfReserveByDayResponse;
	treeIntact?: boolean | null;
	entries: Array<GetVaultMarketProofOfReserveMeResponseEntries>;
}
export function GetVaultMarketProofOfReserveMeResponseFromJSON(json: any): GetVaultMarketProofOfReserveMeResponse {
	return GetVaultMarketProofOfReserveMeResponseFromJSONTyped(json, false);
}
export function GetVaultMarketProofOfReserveMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketProofOfReserveMeResponse {
	if (json == null) return json;
	return {
		'snapshot': GetVaultMarketProofOfReserveByDayResponseFromJSON(json['snapshot']),
		'treeIntact': json['treeIntact'] ?? undefined,
		'entries': ((json['entries'] as Array<any>).map(GetVaultMarketProofOfReserveMeResponseEntriesFromJSON)),
	};
}
export function GetVaultMarketProofOfReserveMeResponseToJSON(value?: GetVaultMarketProofOfReserveMeResponse | null): any {
	if (value == null) return value;
	return {
		'snapshot': GetVaultMarketProofOfReserveByDayResponseToJSON(value.snapshot),
		'treeIntact': value.treeIntact,
		'entries': ((value.entries as Array<any>).map(GetVaultMarketProofOfReserveMeResponseEntriesToJSON)),
	};
}
