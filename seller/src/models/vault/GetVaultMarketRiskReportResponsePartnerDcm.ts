import { GetVaultMarketRiskReportResponsePartnerDcmByCategory, GetVaultMarketRiskReportResponsePartnerDcmByCategoryFromJSON, GetVaultMarketRiskReportResponsePartnerDcmByCategoryToJSON } from './GetVaultMarketRiskReportResponsePartnerDcmByCategory.ts';
import { GetVaultMarketRiskReportResponsePartnerDcmNotInScenario, GetVaultMarketRiskReportResponsePartnerDcmNotInScenarioFromJSON, GetVaultMarketRiskReportResponsePartnerDcmNotInScenarioToJSON } from './GetVaultMarketRiskReportResponsePartnerDcmNotInScenario.ts';
import { GetVaultMarketRiskReportResponsePartnerDcmPositions, GetVaultMarketRiskReportResponsePartnerDcmPositionsFromJSON, GetVaultMarketRiskReportResponsePartnerDcmPositionsToJSON } from './GetVaultMarketRiskReportResponsePartnerDcmPositions.ts';
import { GetVaultMarketRiskReportResponsePartnerDcmTotals, GetVaultMarketRiskReportResponsePartnerDcmTotalsFromJSON, GetVaultMarketRiskReportResponsePartnerDcmTotalsToJSON } from './GetVaultMarketRiskReportResponsePartnerDcmTotals.ts';
export interface GetVaultMarketRiskReportResponsePartnerDcm {
	positions: Array<GetVaultMarketRiskReportResponsePartnerDcmPositions>;
	byCategory: Array<GetVaultMarketRiskReportResponsePartnerDcmByCategory>;
	totals: GetVaultMarketRiskReportResponsePartnerDcmTotals;
	notInScenario: Array<GetVaultMarketRiskReportResponsePartnerDcmNotInScenario>;
	scenarioBps: number;
	note: string;
	dcm?: string | null;
	open: boolean;
	linked: boolean;
	accountRef?: string | null;
	readAt?: string | null;
	error?: string | null;
}
export function GetVaultMarketRiskReportResponsePartnerDcmFromJSON(json: any): GetVaultMarketRiskReportResponsePartnerDcm {
	return GetVaultMarketRiskReportResponsePartnerDcmFromJSONTyped(json, false);
}
export function GetVaultMarketRiskReportResponsePartnerDcmFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketRiskReportResponsePartnerDcm {
	if (json == null) return json;
	return {
		'positions': ((json['positions'] as Array<any>).map(GetVaultMarketRiskReportResponsePartnerDcmPositionsFromJSON)),
		'byCategory': ((json['byCategory'] as Array<any>).map(GetVaultMarketRiskReportResponsePartnerDcmByCategoryFromJSON)),
		'totals': GetVaultMarketRiskReportResponsePartnerDcmTotalsFromJSON(json['totals']),
		'notInScenario': ((json['notInScenario'] as Array<any>).map(GetVaultMarketRiskReportResponsePartnerDcmNotInScenarioFromJSON)),
		'scenarioBps': json['scenarioBps'],
		'note': json['note'],
		'dcm': json['dcm'] ?? undefined,
		'open': json['open'],
		'linked': json['linked'],
		'accountRef': json['accountRef'] ?? undefined,
		'readAt': json['readAt'] ?? undefined,
		'error': json['error'] ?? undefined,
	};
}
export function GetVaultMarketRiskReportResponsePartnerDcmToJSON(value?: GetVaultMarketRiskReportResponsePartnerDcm | null): any {
	if (value == null) return value;
	return {
		'positions': ((value.positions as Array<any>).map(GetVaultMarketRiskReportResponsePartnerDcmPositionsToJSON)),
		'byCategory': ((value.byCategory as Array<any>).map(GetVaultMarketRiskReportResponsePartnerDcmByCategoryToJSON)),
		'totals': GetVaultMarketRiskReportResponsePartnerDcmTotalsToJSON(value.totals),
		'notInScenario': ((value.notInScenario as Array<any>).map(GetVaultMarketRiskReportResponsePartnerDcmNotInScenarioToJSON)),
		'scenarioBps': value.scenarioBps,
		'note': value.note,
		'dcm': value.dcm,
		'open': value.open,
		'linked': value.linked,
		'accountRef': value.accountRef,
		'readAt': value.readAt,
		'error': value.error,
	};
}
