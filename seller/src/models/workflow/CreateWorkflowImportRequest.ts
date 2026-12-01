import { exists } from '../../runtime.ts';
import { CreateWorkflowImportRequestOneOf, CreateWorkflowImportRequestOneOfFromJSON, CreateWorkflowImportRequestOneOfToJSON } from './CreateWorkflowImportRequestOneOf.ts';
export interface CreateWorkflowImportRequest {
	graph?: any | null;
	$schema?: string;
	format?: CreateWorkflowImportRequestFormatEnum;
	exportVersion?: number;
	exportedAt?: string;
	name?: string;
	description?: string | null;
	tags?: Array<string>;
	templateId?: string | null;
	stripped?: Array<string>;
	document?: CreateWorkflowImportRequestOneOf;
}
export enum CreateWorkflowImportRequestFormatEnum {
	CrosslyWorkflow = 'crossly.workflow'
}
export function CreateWorkflowImportRequestFromJSON(json: any): CreateWorkflowImportRequest {
	return CreateWorkflowImportRequestFromJSONTyped(json, false);
}
export function CreateWorkflowImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowImportRequest {
	if (json == null) return json;
	return {
		'graph': json['graph'] ?? undefined,
		'$schema': json['$schema'] ?? undefined,
		'format': json['format'] ?? undefined,
		'exportVersion': json['exportVersion'] ?? undefined,
		'exportedAt': json['exportedAt'] ?? undefined,
		'name': json['name'] ?? undefined,
		'description': json['description'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'templateId': json['templateId'] ?? undefined,
		'stripped': json['stripped'] ?? undefined,
		'document': !exists(json, 'document') ? undefined : CreateWorkflowImportRequestOneOfFromJSON(json['document']),
	};
}
export function CreateWorkflowImportRequestToJSON(value?: CreateWorkflowImportRequest | null): any {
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
		'document': CreateWorkflowImportRequestOneOfToJSON(value.document),
	};
}
