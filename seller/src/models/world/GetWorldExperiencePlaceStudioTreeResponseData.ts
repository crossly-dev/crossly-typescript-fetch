import { GetWorldExperiencePlaceStudioTreeResponseDataNodes, GetWorldExperiencePlaceStudioTreeResponseDataNodesFromJSON, GetWorldExperiencePlaceStudioTreeResponseDataNodesToJSON } from './GetWorldExperiencePlaceStudioTreeResponseDataNodes.ts';
export interface GetWorldExperiencePlaceStudioTreeResponseData {
	root?: string | null;
	depth: number;
	nodes: Array<GetWorldExperiencePlaceStudioTreeResponseDataNodes>;
	/** Stopped at MAX_TREE_NODES: ask again with a narrower path or smaller depth. */
	truncated: boolean;
	total: number;
	seq: number;
	role: GetWorldExperiencePlaceStudioTreeResponseDataRoleEnum;
}
export enum GetWorldExperiencePlaceStudioTreeResponseDataRoleEnum {
	Owner = 'owner',
	Editor = 'editor',
	Admin = 'admin',
	Scripter = 'scripter',
	Builder = 'builder',
	Tester = 'tester',
	Analyst = 'analyst'
}
export function GetWorldExperiencePlaceStudioTreeResponseDataFromJSON(json: any): GetWorldExperiencePlaceStudioTreeResponseData {
	return GetWorldExperiencePlaceStudioTreeResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperiencePlaceStudioTreeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperiencePlaceStudioTreeResponseData {
	if (json == null) return json;
	return {
		'root': json['root'] ?? undefined,
		'depth': json['depth'],
		'nodes': ((json['nodes'] as Array<any>).map(GetWorldExperiencePlaceStudioTreeResponseDataNodesFromJSON)),
		'truncated': json['truncated'],
		'total': json['total'],
		'seq': json['seq'],
		'role': json['role'],
	};
}
export function GetWorldExperiencePlaceStudioTreeResponseDataToJSON(value?: GetWorldExperiencePlaceStudioTreeResponseData | null): any {
	if (value == null) return value;
	return {
		'root': value.root,
		'depth': value.depth,
		'nodes': ((value.nodes as Array<any>).map(GetWorldExperiencePlaceStudioTreeResponseDataNodesToJSON)),
		'truncated': value.truncated,
		'total': value.total,
		'seq': value.seq,
		'role': value.role,
	};
}
