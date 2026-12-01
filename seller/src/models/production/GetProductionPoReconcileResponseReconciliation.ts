import { exists, mapValues } from '../../runtime.ts';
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'estimateLandedCents': !exists(json, 'estimateLandedCents') ? undefined : json['estimateLandedCents'],
    'actualLandedCents': !exists(json, 'actualLandedCents') ? undefined : json['actualLandedCents'],
    'varianceCents': !exists(json, 'varianceCents') ? undefined : json['varianceCents'],
    'variancePct': !exists(json, 'variancePct') ? undefined : json['variancePct'],
    'overCollected': !exists(json, 'overCollected') ? undefined : json['overCollected'],
  };
}

export function GetProductionPoReconcileResponseReconciliationToJSON(value?: GetProductionPoReconcileResponseReconciliation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'estimateLandedCents': value.estimateLandedCents,
    'actualLandedCents': value.actualLandedCents,
    'varianceCents': value.varianceCents,
    'variancePct': value.variancePct,
    'overCollected': value.overCollected,
  };
}

