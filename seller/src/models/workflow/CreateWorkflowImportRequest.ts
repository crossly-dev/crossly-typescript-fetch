import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowImportRequestOneOf,
  CreateWorkflowImportRequestOneOfFromJSON,
  CreateWorkflowImportRequestOneOfFromJSONTyped,
  CreateWorkflowImportRequestOneOfToJSON,
} from './CreateWorkflowImportRequestOneOf.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graph': !exists(json, 'graph') ? undefined : json['graph'],
    '$schema': !exists(json, '$schema') ? undefined : json['$schema'],
    'format': !exists(json, 'format') ? undefined : json['format'],
    'exportVersion': !exists(json, 'exportVersion') ? undefined : json['exportVersion'],
    'exportedAt': !exists(json, 'exportedAt') ? undefined : json['exportedAt'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'templateId': !exists(json, 'templateId') ? undefined : json['templateId'],
    'stripped': !exists(json, 'stripped') ? undefined : json['stripped'],
    'document': !exists(json, 'document') ? undefined : CreateWorkflowImportRequestOneOfFromJSON(json['document']),
  };
}

export function CreateWorkflowImportRequestToJSON(value?: CreateWorkflowImportRequest | null): any {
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
    'document': CreateWorkflowImportRequestOneOfToJSON(value.document),
  };
}

