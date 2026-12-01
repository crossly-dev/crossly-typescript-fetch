export interface CreateWorldExperiencePlaceAssistantResponseDataChangesItem {
	kind: string;
	path?: string;
	newSource?: string;
	baseSource?: string | null;
	note?: string | null;
	parentPath?: string;
	nodes?: Array<{ [key: string]: any; }>;
	ops?: Array<any>;
}
export function CreateWorldExperiencePlaceAssistantResponseDataChangesItemFromJSON(json: any): CreateWorldExperiencePlaceAssistantResponseDataChangesItem {
	return CreateWorldExperiencePlaceAssistantResponseDataChangesItemFromJSONTyped(json, false);
}
export function CreateWorldExperiencePlaceAssistantResponseDataChangesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperiencePlaceAssistantResponseDataChangesItem {
	if (json == null) return json;
	return {
		'kind': json['kind'],
		'path': json['path'] ?? undefined,
		'newSource': json['newSource'] ?? undefined,
		'baseSource': json['baseSource'] ?? undefined,
		'note': json['note'] ?? undefined,
		'parentPath': json['parentPath'] ?? undefined,
		'nodes': json['nodes'] ?? undefined,
		'ops': json['ops'] ?? undefined,
	};
}
export function CreateWorldExperiencePlaceAssistantResponseDataChangesItemToJSON(value?: CreateWorldExperiencePlaceAssistantResponseDataChangesItem | null): any {
	if (value == null) return value;
	return {
		'kind': value.kind,
		'path': value.path,
		'newSource': value.newSource,
		'baseSource': value.baseSource,
		'note': value.note,
		'parentPath': value.parentPath,
		'nodes': value.nodes,
		'ops': value.ops,
	};
}
