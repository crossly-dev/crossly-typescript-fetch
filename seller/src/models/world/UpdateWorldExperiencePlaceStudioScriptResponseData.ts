import { CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint, CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSON, CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintToJSON } from './CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint.ts';
import { UpdateWorldExperiencePlaceStudioScriptResponseDataDiff, UpdateWorldExperiencePlaceStudioScriptResponseDataDiffFromJSON, UpdateWorldExperiencePlaceStudioScriptResponseDataDiffToJSON } from './UpdateWorldExperiencePlaceStudioScriptResponseDataDiff.ts';
export interface UpdateWorldExperiencePlaceStudioScriptResponseData {
	path: string;
	nodeId: string;
	saved: boolean;
	stale: boolean;
	lint: Array<CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint>;
	diff: Array<UpdateWorldExperiencePlaceStudioScriptResponseDataDiff>;
}
export function UpdateWorldExperiencePlaceStudioScriptResponseDataFromJSON(json: any): UpdateWorldExperiencePlaceStudioScriptResponseData {
	return UpdateWorldExperiencePlaceStudioScriptResponseDataFromJSONTyped(json, false);
}
export function UpdateWorldExperiencePlaceStudioScriptResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperiencePlaceStudioScriptResponseData {
	if (json == null) return json;
	return {
		'path': json['path'],
		'nodeId': json['nodeId'],
		'saved': json['saved'],
		'stale': json['stale'],
		'lint': ((json['lint'] as Array<any>).map(CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintFromJSON)),
		'diff': ((json['diff'] as Array<any>).map(UpdateWorldExperiencePlaceStudioScriptResponseDataDiffFromJSON)),
	};
}
export function UpdateWorldExperiencePlaceStudioScriptResponseDataToJSON(value?: UpdateWorldExperiencePlaceStudioScriptResponseData | null): any {
	if (value == null) return value;
	return {
		'path': value.path,
		'nodeId': value.nodeId,
		'saved': value.saved,
		'stale': value.stale,
		'lint': ((value.lint as Array<any>).map(CreateWorldExperiencePlaceStudioScriptCommitResponseDataLintToJSON)),
		'diff': ((value.diff as Array<any>).map(UpdateWorldExperiencePlaceStudioScriptResponseDataDiffToJSON)),
	};
}
