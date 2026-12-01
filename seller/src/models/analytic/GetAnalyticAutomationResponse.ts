import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticAutomationByWorkflowIdResponseWindow,
  GetAnalyticAutomationByWorkflowIdResponseWindowFromJSON,
  GetAnalyticAutomationByWorkflowIdResponseWindowFromJSONTyped,
  GetAnalyticAutomationByWorkflowIdResponseWindowToJSON,
} from './GetAnalyticAutomationByWorkflowIdResponseWindow.ts';
import {
  GetAnalyticAutomationByWorkflowIdResponseWorkflow,
  GetAnalyticAutomationByWorkflowIdResponseWorkflowFromJSON,
  GetAnalyticAutomationByWorkflowIdResponseWorkflowFromJSONTyped,
  GetAnalyticAutomationByWorkflowIdResponseWorkflowToJSON,
} from './GetAnalyticAutomationByWorkflowIdResponseWorkflow.ts';
import {
  GetAnalyticAutomationResponseTotals,
  GetAnalyticAutomationResponseTotalsFromJSON,
  GetAnalyticAutomationResponseTotalsFromJSONTyped,
  GetAnalyticAutomationResponseTotalsToJSON,
} from './GetAnalyticAutomationResponseTotals.ts';

export interface GetAnalyticAutomationResponse {
  window: GetAnalyticAutomationByWorkflowIdResponseWindow;
  /**
   * Every workflow with activity in the window, plus every non-archived workflow; best earners first.
   */
  workflows: Array<GetAnalyticAutomationByWorkflowIdResponseWorkflow>;
  totals: GetAnalyticAutomationResponseTotals;
}

export function GetAnalyticAutomationResponseFromJSON(json: any): GetAnalyticAutomationResponse {
  return GetAnalyticAutomationResponseFromJSONTyped(json, false);
}

export function GetAnalyticAutomationResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticAutomationResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'window': GetAnalyticAutomationByWorkflowIdResponseWindowFromJSON(json['window']),
    'workflows': ((json['workflows'] as Array<any>).map(GetAnalyticAutomationByWorkflowIdResponseWorkflowFromJSON)),
    'totals': GetAnalyticAutomationResponseTotalsFromJSON(json['totals']),
  };
}

export function GetAnalyticAutomationResponseToJSON(value?: GetAnalyticAutomationResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'window': GetAnalyticAutomationByWorkflowIdResponseWindowToJSON(value.window),
    'workflows': ((value.workflows as Array<any>).map(GetAnalyticAutomationByWorkflowIdResponseWorkflowToJSON)),
    'totals': GetAnalyticAutomationResponseTotalsToJSON(value.totals),
  };
}

