import { GetCreatorRewardFormulaResponseDataFormula, GetCreatorRewardFormulaResponseDataFormulaFromJSON, GetCreatorRewardFormulaResponseDataFormulaToJSON } from '../creator/GetCreatorRewardFormulaResponseDataFormula.ts';
export interface GetPublicCreatorRewardReconciliationResponseDataInForce {
	termsVersion: number;
	poolShareBps: number;
	formula: GetCreatorRewardFormulaResponseDataFormula;
}
export function GetPublicCreatorRewardReconciliationResponseDataInForceFromJSON(json: any): GetPublicCreatorRewardReconciliationResponseDataInForce {
	return GetPublicCreatorRewardReconciliationResponseDataInForceFromJSONTyped(json, false);
}
export function GetPublicCreatorRewardReconciliationResponseDataInForceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPublicCreatorRewardReconciliationResponseDataInForce {
	if (json == null) return json;
	return {
		'termsVersion': json['termsVersion'],
		'poolShareBps': json['poolShareBps'],
		'formula': GetCreatorRewardFormulaResponseDataFormulaFromJSON(json['formula']),
	};
}
export function GetPublicCreatorRewardReconciliationResponseDataInForceToJSON(value?: GetPublicCreatorRewardReconciliationResponseDataInForce | null): any {
	if (value == null) return value;
	return {
		'termsVersion': value.termsVersion,
		'poolShareBps': value.poolShareBps,
		'formula': GetCreatorRewardFormulaResponseDataFormulaToJSON(value.formula),
	};
}
