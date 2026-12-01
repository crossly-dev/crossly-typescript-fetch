import { GetCreatorRewardFormulaResponseDataScheduled, GetCreatorRewardFormulaResponseDataScheduledFromJSON, GetCreatorRewardFormulaResponseDataScheduledToJSON } from '../creator/GetCreatorRewardFormulaResponseDataScheduled.ts';
import { GetPublicCreatorRewardReconciliationResponseDataInForce, GetPublicCreatorRewardReconciliationResponseDataInForceFromJSON, GetPublicCreatorRewardReconciliationResponseDataInForceToJSON } from './GetPublicCreatorRewardReconciliationResponseDataInForce.ts';
import { GetPublicCreatorRewardReconciliationResponseDataMonths, GetPublicCreatorRewardReconciliationResponseDataMonthsFromJSON, GetPublicCreatorRewardReconciliationResponseDataMonthsToJSON } from './GetPublicCreatorRewardReconciliationResponseDataMonths.ts';
import { GetPublicCreatorRewardReconciliationResponseDataTotals, GetPublicCreatorRewardReconciliationResponseDataTotalsFromJSON, GetPublicCreatorRewardReconciliationResponseDataTotalsToJSON } from './GetPublicCreatorRewardReconciliationResponseDataTotals.ts';
export interface GetPublicCreatorRewardReconciliationResponseData {
	generatedAt: string;
	inForce: GetPublicCreatorRewardReconciliationResponseDataInForce;
	noticeDays: number;
	scheduled: Array<GetCreatorRewardFormulaResponseDataScheduled>;
	totals: GetPublicCreatorRewardReconciliationResponseDataTotals;
	months: Array<GetPublicCreatorRewardReconciliationResponseDataMonths>;
}
export function GetPublicCreatorRewardReconciliationResponseDataFromJSON(json: any): GetPublicCreatorRewardReconciliationResponseData {
	return GetPublicCreatorRewardReconciliationResponseDataFromJSONTyped(json, false);
}
export function GetPublicCreatorRewardReconciliationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPublicCreatorRewardReconciliationResponseData {
	if (json == null) return json;
	return {
		'generatedAt': json['generatedAt'],
		'inForce': GetPublicCreatorRewardReconciliationResponseDataInForceFromJSON(json['inForce']),
		'noticeDays': json['noticeDays'],
		'scheduled': ((json['scheduled'] as Array<any>).map(GetCreatorRewardFormulaResponseDataScheduledFromJSON)),
		'totals': GetPublicCreatorRewardReconciliationResponseDataTotalsFromJSON(json['totals']),
		'months': ((json['months'] as Array<any>).map(GetPublicCreatorRewardReconciliationResponseDataMonthsFromJSON)),
	};
}
export function GetPublicCreatorRewardReconciliationResponseDataToJSON(value?: GetPublicCreatorRewardReconciliationResponseData | null): any {
	if (value == null) return value;
	return {
		'generatedAt': value.generatedAt,
		'inForce': GetPublicCreatorRewardReconciliationResponseDataInForceToJSON(value.inForce),
		'noticeDays': value.noticeDays,
		'scheduled': ((value.scheduled as Array<any>).map(GetCreatorRewardFormulaResponseDataScheduledToJSON)),
		'totals': GetPublicCreatorRewardReconciliationResponseDataTotalsToJSON(value.totals),
		'months': ((value.months as Array<any>).map(GetPublicCreatorRewardReconciliationResponseDataMonthsToJSON)),
	};
}
