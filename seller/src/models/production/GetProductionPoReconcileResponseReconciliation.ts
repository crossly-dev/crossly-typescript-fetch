export interface GetProductionPoReconcileResponseReconciliation {
	estimateLandedCents?: number | null;
	actualLandedCents?: number | null;
	varianceCents?: number | null;
	variancePct?: number | null;
	overCollected?: boolean | null;
}
export function GetProductionPoReconcileResponseReconciliationFromJSON(json: any): GetProductionPoReconcileResponseReconciliation {
	return GetProductionPoReconcileResponseReconciliationFromJSONTyped(json, false);
}
export function GetProductionPoReconcileResponseReconciliationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionPoReconcileResponseReconciliation {
	if (json == null) return json;
	return {
		'estimateLandedCents': json['estimateLandedCents'] ?? undefined,
		'actualLandedCents': json['actualLandedCents'] ?? undefined,
		'varianceCents': json['varianceCents'] ?? undefined,
		'variancePct': json['variancePct'] ?? undefined,
		'overCollected': json['overCollected'] ?? undefined,
	};
}
export function GetProductionPoReconcileResponseReconciliationToJSON(value?: GetProductionPoReconcileResponseReconciliation | null): any {
	if (value == null) return value;
	return {
		'estimateLandedCents': value.estimateLandedCents,
		'actualLandedCents': value.actualLandedCents,
		'varianceCents': value.varianceCents,
		'variancePct': value.variancePct,
		'overCollected': value.overCollected,
	};
}
