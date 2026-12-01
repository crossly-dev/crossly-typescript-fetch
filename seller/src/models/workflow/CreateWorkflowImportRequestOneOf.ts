export interface CreateWorkflowImportRequestOneOf {
	graph: any | null;
	$schema?: string;
	format?: CreateWorkflowImportRequestOneOfFormatEnum;
	exportVersion?: number;
	exportedAt?: string;
	name?: string;
	description?: string | null;
	tags?: Array<string>;
	templateId?: string | null;
	stripped?: Array<string>;
}
export enum CreateWorkflowImportRequestOneOfFormatEnum {
	CrosslyWorkflow = 'crossly.workflow'
}
export function CreateWorkflowImportRequestOneOfFromJSON(json: any): CreateWorkflowImportRequestOneOf {
	return CreateWorkflowImportRequestOneOfFromJSONTyped(json, false);
}
export function CreateWorkflowImportRequestOneOfFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowImportRequestOneOf {
	if (json == null) return json;
	return {
		'graph': json['graph'],
		'$schema': json['$schema'] ?? undefined,
		'format': json['format'] ?? undefined,
		'exportVersion': json['exportVersion'] ?? undefined,
		'exportedAt': json['exportedAt'] ?? undefined,
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'templateId': json['templateId'] ?? undefined,
		'stripped': json['stripped'] ?? undefined,
	};
}
export function CreateWorkflowImportRequestOneOfToJSON(value?: CreateWorkflowImportRequestOneOf | null): any {
	if (value == null) return value;
	return {
		'graph': value.graph,
		'$schema': value.$schema,
		'format': value.format,
		'exportVersion': value.exportVersion,
		'exportedAt': value.exportedAt,
		'name': value.name,
		'description': value.description,
		'tags': value.tags,
		'templateId': value.templateId,
		'stripped': value.stripped,
	};
}
