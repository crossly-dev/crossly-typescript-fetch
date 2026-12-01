import { exists, mapValues } from '../../runtime.ts';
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graph': json['graph'],
    '$schema': !exists(json, '$schema') ? undefined : json['$schema'],
    'format': !exists(json, 'format') ? undefined : json['format'],
    'exportVersion': !exists(json, 'exportVersion') ? undefined : json['exportVersion'],
    'exportedAt': !exists(json, 'exportedAt') ? undefined : json['exportedAt'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'templateId': !exists(json, 'templateId') ? undefined : json['templateId'],
    'stripped': !exists(json, 'stripped') ? undefined : json['stripped'],
  };
}

export function CreateWorkflowImportRequestOneOfToJSON(value?: CreateWorkflowImportRequestOneOf | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

