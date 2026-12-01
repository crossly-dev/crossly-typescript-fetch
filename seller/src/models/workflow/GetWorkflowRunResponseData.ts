import { exists } from '../../runtime.ts';
import { GetWorkflowRunResponseDataGraph, GetWorkflowRunResponseDataGraphFromJSON, GetWorkflowRunResponseDataGraphToJSON } from './GetWorkflowRunResponseDataGraph.ts';
import { GetWorkflowRunResponseDataNodeRuns, GetWorkflowRunResponseDataNodeRunsFromJSON, GetWorkflowRunResponseDataNodeRunsToJSON } from './GetWorkflowRunResponseDataNodeRuns.ts';
import { GetWorkflowRunResponseDataRun, GetWorkflowRunResponseDataRunFromJSON, GetWorkflowRunResponseDataRunToJSON } from './GetWorkflowRunResponseDataRun.ts';
export interface GetWorkflowRunResponseData {
	run: GetWorkflowRunResponseDataRun;
	graph?: GetWorkflowRunResponseDataGraph | null;
	nodeRuns: Array<GetWorkflowRunResponseDataNodeRuns>;
}
export function GetWorkflowRunResponseDataFromJSON(json: any): GetWorkflowRunResponseData {
	return GetWorkflowRunResponseDataFromJSONTyped(json, false);
}
export function GetWorkflowRunResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowRunResponseData {
	if (json == null) return json;
	return {
		'run': GetWorkflowRunResponseDataRunFromJSON(json['run']),
		'graph': !exists(json, 'graph') ? undefined : GetWorkflowRunResponseDataGraphFromJSON(json['graph']),
		'nodeRuns': ((json['nodeRuns'] as Array<any>).map(GetWorkflowRunResponseDataNodeRunsFromJSON)),
	};
}
export function GetWorkflowRunResponseDataToJSON(value?: GetWorkflowRunResponseData | null): any {
	if (value == null) return value;
	return {
		'run': GetWorkflowRunResponseDataRunToJSON(value.run),
		'graph': GetWorkflowRunResponseDataGraphToJSON(value.graph),
		'nodeRuns': ((value.nodeRuns as Array<any>).map(GetWorkflowRunResponseDataNodeRunsToJSON)),
	};
}
