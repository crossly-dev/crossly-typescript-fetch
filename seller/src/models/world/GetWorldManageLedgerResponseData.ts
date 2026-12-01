import { GetWorldManageLedgerResponseDataByKind, GetWorldManageLedgerResponseDataByKindFromJSON, GetWorldManageLedgerResponseDataByKindToJSON } from './GetWorldManageLedgerResponseDataByKind.ts';
import { GetWorldManageLedgerResponseDataLines, GetWorldManageLedgerResponseDataLinesFromJSON, GetWorldManageLedgerResponseDataLinesToJSON } from './GetWorldManageLedgerResponseDataLines.ts';
export interface GetWorldManageLedgerResponseData {
	days: number;
	since: string;
	inCents: number;
	outCents: number;
	netCents: number;
	byKind: GetWorldManageLedgerResponseDataByKind;
	lines: Array<GetWorldManageLedgerResponseDataLines>;
}
export function GetWorldManageLedgerResponseDataFromJSON(json: any): GetWorldManageLedgerResponseData {
	return GetWorldManageLedgerResponseDataFromJSONTyped(json, false);
}
export function GetWorldManageLedgerResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageLedgerResponseData {
	if (json == null) return json;
	return {
		'days': json['days'],
		'since': json['since'],
		'inCents': json['inCents'],
		'outCents': json['outCents'],
		'netCents': json['netCents'],
		'byKind': GetWorldManageLedgerResponseDataByKindFromJSON(json['byKind']),
		'lines': ((json['lines'] as Array<any>).map(GetWorldManageLedgerResponseDataLinesFromJSON)),
	};
}
export function GetWorldManageLedgerResponseDataToJSON(value?: GetWorldManageLedgerResponseData | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'since': value.since,
		'inCents': value.inCents,
		'outCents': value.outCents,
		'netCents': value.netCents,
		'byKind': GetWorldManageLedgerResponseDataByKindToJSON(value.byKind),
		'lines': ((value.lines as Array<any>).map(GetWorldManageLedgerResponseDataLinesToJSON)),
	};
}
