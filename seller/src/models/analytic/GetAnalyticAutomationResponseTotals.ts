import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticAutomationByWorkflowIdResponseWorkflowCost,
  GetAnalyticAutomationByWorkflowIdResponseWorkflowCostFromJSON,
  GetAnalyticAutomationByWorkflowIdResponseWorkflowCostFromJSONTyped,
  GetAnalyticAutomationByWorkflowIdResponseWorkflowCostToJSON,
} from './GetAnalyticAutomationByWorkflowIdResponseWorkflowCost.ts';
import {
  GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByAction,
  GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionFromJSON,
  GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionFromJSONTyped,
  GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionToJSON,
} from './GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByAction.ts';

export interface GetAnalyticAutomationResponseTotals {
  /**
   * Live runs started in the window.
   */
  runs: number;
  /**
   * Side effects on listings in the window.
   */
  touches: number;
  touchesByAction: GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByAction;
  /**
   * Completed sales credited to this workflow.
   */
  attributedOrders: number;
  /**
   * Of those, the ones whose winning touch was an accepted offer.
   */
  directOrders: number;
  attributedRevenueCents: number;
  attributedNetProfitCents: number;
  /**
   * Offers this workflow accepted in the window.
   */
  offersAccepted: number;
  cost: GetAnalyticAutomationByWorkflowIdResponseWorkflowCost;
}

export function GetAnalyticAutomationResponseTotalsFromJSON(json: any): GetAnalyticAutomationResponseTotals {
  return GetAnalyticAutomationResponseTotalsFromJSONTyped(json, false);
}

export function GetAnalyticAutomationResponseTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticAutomationResponseTotals {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'runs': json['runs'],
    'touches': json['touches'],
    'touchesByAction': GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionFromJSON(json['touchesByAction']),
    'attributedOrders': json['attributedOrders'],
    'directOrders': json['directOrders'],
    'attributedRevenueCents': json['attributedRevenueCents'],
    'attributedNetProfitCents': json['attributedNetProfitCents'],
    'offersAccepted': json['offersAccepted'],
    'cost': GetAnalyticAutomationByWorkflowIdResponseWorkflowCostFromJSON(json['cost']),
  };
}

export function GetAnalyticAutomationResponseTotalsToJSON(value?: GetAnalyticAutomationResponseTotals | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'runs': value.runs,
    'touches': value.touches,
    'touchesByAction': GetAnalyticAutomationByWorkflowIdResponseWorkflowTouchesByActionToJSON(value.touchesByAction),
    'attributedOrders': value.attributedOrders,
    'directOrders': value.directOrders,
    'attributedRevenueCents': value.attributedRevenueCents,
    'attributedNetProfitCents': value.attributedNetProfitCents,
    'offersAccepted': value.offersAccepted,
    'cost': GetAnalyticAutomationByWorkflowIdResponseWorkflowCostToJSON(value.cost),
  };
}

