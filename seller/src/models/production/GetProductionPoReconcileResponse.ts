import { GetProductionPoReconcileResponseReconciliation, GetProductionPoReconcileResponseReconciliationFromJSON, GetProductionPoReconcileResponseReconciliationToJSON } from './GetProductionPoReconcileResponseReconciliation.ts';
export interface GetProductionPoReconcileResponse {
	reconciliation: GetProductionPoReconcileResponseReconciliation;
}
export function GetProductionPoReconcileResponseFromJSON(json: any): GetProductionPoReconcileResponse {
	return GetProductionPoReconcileResponseFromJSONTyped(json, false);
}
export function GetProductionPoReconcileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionPoReconcileResponse {
	if (json == null) return json;
	return {
		'reconciliation': GetProductionPoReconcileResponseReconciliationFromJSON(json['reconciliation']),
	};
}
export function GetProductionPoReconcileResponseToJSON(value?: GetProductionPoReconcileResponse | null): any {
	if (value == null) return value;
	return {
		'reconciliation': GetProductionPoReconcileResponseReconciliationToJSON(value.reconciliation),
	};
}
