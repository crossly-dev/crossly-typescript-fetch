import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticAutomationByWorkflowIdResponseWorkflowCost {
  /**
   * Boost fees on the attributed sales of listings this workflow boosted (rate × sale price), cents.
   */
  adSpendCents: number;
  /**
   * Crossly credits the workflow spent. Null: workflow runs are not metered in credits today.
   */
  credits?: number | null;
}

export function GetAnalyticAutomationByWorkflowIdResponseWorkflowCostFromJSON(json: any): GetAnalyticAutomationByWorkflowIdResponseWorkflowCost {
  return GetAnalyticAutomationByWorkflowIdResponseWorkflowCostFromJSONTyped(json, false);
}

export function GetAnalyticAutomationByWorkflowIdResponseWorkflowCostFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticAutomationByWorkflowIdResponseWorkflowCost {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'adSpendCents': json['adSpendCents'],
    'credits': !exists(json, 'credits') ? undefined : json['credits'],
  };
}

export function GetAnalyticAutomationByWorkflowIdResponseWorkflowCostToJSON(value?: GetAnalyticAutomationByWorkflowIdResponseWorkflowCost | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'adSpendCents': value.adSpendCents,
    'credits': value.credits,
  };
}

