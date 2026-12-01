import { GetProductionRunResponseRuns, GetProductionRunResponseRunsFromJSON, GetProductionRunResponseRunsToJSON } from './GetProductionRunResponseRuns.ts';
export interface GetProductionRunResponse {
	runs: Array<GetProductionRunResponseRuns>;
}
export function GetProductionRunResponseFromJSON(json: any): GetProductionRunResponse {
	return GetProductionRunResponseFromJSONTyped(json, false);
}
export function GetProductionRunResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionRunResponse {
	if (json == null) return json;
	return {
		'runs': ((json['runs'] as Array<any>).map(GetProductionRunResponseRunsFromJSON)),
	};
}
export function GetProductionRunResponseToJSON(value?: GetProductionRunResponse | null): any {
	if (value == null) return value;
	return {
		'runs': ((value.runs as Array<any>).map(GetProductionRunResponseRunsToJSON)),
	};
}
