import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticAutomationByWorkflowIdResponseWindow {
  /**
   * ISO instants.
   */
  from: string;
  to: string;
  attributionWindowDays: number;
}

export function GetAnalyticAutomationByWorkflowIdResponseWindowFromJSON(json: any): GetAnalyticAutomationByWorkflowIdResponseWindow {
  return GetAnalyticAutomationByWorkflowIdResponseWindowFromJSONTyped(json, false);
}

export function GetAnalyticAutomationByWorkflowIdResponseWindowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticAutomationByWorkflowIdResponseWindow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'from': json['from'],
    'to': json['to'],
    'attributionWindowDays': json['attributionWindowDays'],
  };
}

export function GetAnalyticAutomationByWorkflowIdResponseWindowToJSON(value?: GetAnalyticAutomationByWorkflowIdResponseWindow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'from': value.from,
    'to': value.to,
    'attributionWindowDays': value.attributionWindowDays,
  };
}

