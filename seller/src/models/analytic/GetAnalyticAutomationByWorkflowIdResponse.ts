import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticAutomationByWorkflowIdResponseSeries,
  GetAnalyticAutomationByWorkflowIdResponseSeriesFromJSON,
  GetAnalyticAutomationByWorkflowIdResponseSeriesFromJSONTyped,
  GetAnalyticAutomationByWorkflowIdResponseSeriesToJSON,
} from './GetAnalyticAutomationByWorkflowIdResponseSeries.ts';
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

export interface GetAnalyticAutomationByWorkflowIdResponse {
  window: GetAnalyticAutomationByWorkflowIdResponseWindow;
  workflow: GetAnalyticAutomationByWorkflowIdResponseWorkflow;
  series: Array<GetAnalyticAutomationByWorkflowIdResponseSeries>;
}

export function GetAnalyticAutomationByWorkflowIdResponseFromJSON(json: any): GetAnalyticAutomationByWorkflowIdResponse {
  return GetAnalyticAutomationByWorkflowIdResponseFromJSONTyped(json, false);
}

export function GetAnalyticAutomationByWorkflowIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticAutomationByWorkflowIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'window': GetAnalyticAutomationByWorkflowIdResponseWindowFromJSON(json['window']),
    'workflow': GetAnalyticAutomationByWorkflowIdResponseWorkflowFromJSON(json['workflow']),
    'series': ((json['series'] as Array<any>).map(GetAnalyticAutomationByWorkflowIdResponseSeriesFromJSON)),
  };
}

export function GetAnalyticAutomationByWorkflowIdResponseToJSON(value?: GetAnalyticAutomationByWorkflowIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'window': GetAnalyticAutomationByWorkflowIdResponseWindowToJSON(value.window),
    'workflow': GetAnalyticAutomationByWorkflowIdResponseWorkflowToJSON(value.workflow),
    'series': ((value.series as Array<any>).map(GetAnalyticAutomationByWorkflowIdResponseSeriesToJSON)),
  };
}

