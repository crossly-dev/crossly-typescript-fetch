import { exists } from '../../runtime.ts';
import { GetAppEarningResponseLedger, GetAppEarningResponseLedgerFromJSON, GetAppEarningResponseLedgerToJSON } from './GetAppEarningResponseLedger.ts';
import { GetAppEarningResponseSummary, GetAppEarningResponseSummaryFromJSON, GetAppEarningResponseSummaryToJSON } from './GetAppEarningResponseSummary.ts';
import { IdName, IdNameFromJSON, IdNameToJSON } from '../common/IdName.ts';
export interface GetAppEarningResponse {
	summary: GetAppEarningResponseSummary;
	ledger: Array<GetAppEarningResponseLedger>;
	store?: IdName | null;
	/** True while the app has no store: earnings keep accruing and wait here, never lost. */
	held: boolean;
}
export function GetAppEarningResponseFromJSON(json: any): GetAppEarningResponse {
	return GetAppEarningResponseFromJSONTyped(json, false);
}
export function GetAppEarningResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAppEarningResponse {
	if (json == null) return json;
	return {
		'summary': GetAppEarningResponseSummaryFromJSON(json['summary']),
		'ledger': ((json['ledger'] as Array<any>).map(GetAppEarningResponseLedgerFromJSON)),
		'store': !exists(json, 'store') ? undefined : IdNameFromJSON(json['store']),
		'held': json['held'],
	};
}
export function GetAppEarningResponseToJSON(value?: GetAppEarningResponse | null): any {
	if (value == null) return value;
	return {
		'summary': GetAppEarningResponseSummaryToJSON(value.summary),
		'ledger': ((value.ledger as Array<any>).map(GetAppEarningResponseLedgerToJSON)),
		'store': IdNameToJSON(value.store),
		'held': value.held,
	};
}
