import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticAutomationByWorkflowIdResponseSeries {
  /**
   * YYYY-MM-DD (UTC).
   */
  date: string;
  runs: number;
  touches: number;
  attributedOrders: number;
  attributedRevenueCents: number;
  attributedNetProfitCents: number;
  offersAccepted: number;
}

export function GetAnalyticAutomationByWorkflowIdResponseSeriesFromJSON(json: any): GetAnalyticAutomationByWorkflowIdResponseSeries {
  return GetAnalyticAutomationByWorkflowIdResponseSeriesFromJSONTyped(json, false);
}

export function GetAnalyticAutomationByWorkflowIdResponseSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticAutomationByWorkflowIdResponseSeries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'date': json['date'],
    'runs': json['runs'],
    'touches': json['touches'],
    'attributedOrders': json['attributedOrders'],
    'attributedRevenueCents': json['attributedRevenueCents'],
    'attributedNetProfitCents': json['attributedNetProfitCents'],
    'offersAccepted': json['offersAccepted'],
  };
}

export function GetAnalyticAutomationByWorkflowIdResponseSeriesToJSON(value?: GetAnalyticAutomationByWorkflowIdResponseSeries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'date': value.date,
    'runs': value.runs,
    'touches': value.touches,
    'attributedOrders': value.attributedOrders,
    'attributedRevenueCents': value.attributedRevenueCents,
    'attributedNetProfitCents': value.attributedNetProfitCents,
    'offersAccepted': value.offersAccepted,
  };
}

