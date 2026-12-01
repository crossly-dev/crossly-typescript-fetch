import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowRunResponseDataGraph,
  GetWorkflowRunResponseDataGraphFromJSON,
  GetWorkflowRunResponseDataGraphFromJSONTyped,
  GetWorkflowRunResponseDataGraphToJSON,
} from './GetWorkflowRunResponseDataGraph.ts';
import {
  GetWorkflowRunResponseDataNodeRuns,
  GetWorkflowRunResponseDataNodeRunsFromJSON,
  GetWorkflowRunResponseDataNodeRunsFromJSONTyped,
  GetWorkflowRunResponseDataNodeRunsToJSON,
} from './GetWorkflowRunResponseDataNodeRuns.ts';
import {
  GetWorkflowRunResponseDataRun,
  GetWorkflowRunResponseDataRunFromJSON,
  GetWorkflowRunResponseDataRunFromJSONTyped,
  GetWorkflowRunResponseDataRunToJSON,
} from './GetWorkflowRunResponseDataRun.ts';

export interface GetWorkflowRunResponseData {
  run: GetWorkflowRunResponseDataRun;
  graph?: GetWorkflowRunResponseDataGraph | null;
  nodeRuns: Array<GetWorkflowRunResponseDataNodeRuns>;
}

export function GetWorkflowRunResponseDataFromJSON(json: any): GetWorkflowRunResponseData {
  return GetWorkflowRunResponseDataFromJSONTyped(json, false);
}

export function GetWorkflowRunResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowRunResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'run': GetWorkflowRunResponseDataRunFromJSON(json['run']),
    'graph': !exists(json, 'graph') ? undefined : GetWorkflowRunResponseDataGraphFromJSON(json['graph']),
    'nodeRuns': ((json['nodeRuns'] as Array<any>).map(GetWorkflowRunResponseDataNodeRunsFromJSON)),
  };
}

export function GetWorkflowRunResponseDataToJSON(value?: GetWorkflowRunResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'run': GetWorkflowRunResponseDataRunToJSON(value.run),
    'graph': GetWorkflowRunResponseDataGraphToJSON(value.graph),
    'nodeRuns': ((value.nodeRuns as Array<any>).map(GetWorkflowRunResponseDataNodeRunsToJSON)),
  };
}

