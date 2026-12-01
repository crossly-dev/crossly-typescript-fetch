import { exists, mapValues } from '../../runtime.ts';
import {
  GetProductionPoReconcileResponseReconciliation,
  GetProductionPoReconcileResponseReconciliationFromJSON,
  GetProductionPoReconcileResponseReconciliationFromJSONTyped,
  GetProductionPoReconcileResponseReconciliationToJSON,
} from './GetProductionPoReconcileResponseReconciliation.ts';

export interface GetProductionPoReconcileResponse {
  reconciliation: GetProductionPoReconcileResponseReconciliation;
}

export function GetProductionPoReconcileResponseFromJSON(json: any): GetProductionPoReconcileResponse {
  return GetProductionPoReconcileResponseFromJSONTyped(json, false);
}

export function GetProductionPoReconcileResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionPoReconcileResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reconciliation': GetProductionPoReconcileResponseReconciliationFromJSON(json['reconciliation']),
  };
}

export function GetProductionPoReconcileResponseToJSON(value?: GetProductionPoReconcileResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reconciliation': GetProductionPoReconcileResponseReconciliationToJSON(value.reconciliation),
  };
}

