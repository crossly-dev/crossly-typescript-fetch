import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowExportResponseGraph,
  GetWorkflowExportResponseGraphFromJSON,
  GetWorkflowExportResponseGraphFromJSONTyped,
  GetWorkflowExportResponseGraphToJSON,
} from './GetWorkflowExportResponseGraph.ts';

export interface GetWorkflowExportResponse {
  /**
   * The published JSON Schema (workflow-v1.json), so an editor validates a downloaded file. Ignored on import.
   */
  $schema: string;
  format: string;
  exportVersion: number;
  exportedAt: string;
  name: string;
  description?: string | null;
  tags: Array<string>;
  templateId?: string | null;
  graph: GetWorkflowExportResponseGraph;
  /**
   * `nodeId.paramKey` / `settings.vars.<key>` paths that were blanked.
   */
  stripped: Array<string>;
}

export function GetWorkflowExportResponseFromJSON(json: any): GetWorkflowExportResponse {
  return GetWorkflowExportResponseFromJSONTyped(json, false);
}

export function GetWorkflowExportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowExportResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    '$schema': json['$schema'],
    'format': json['format'],
    'exportVersion': json['exportVersion'],
    'exportedAt': json['exportedAt'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'tags': json['tags'],
    'templateId': !exists(json, 'templateId') ? undefined : json['templateId'],
    'graph': GetWorkflowExportResponseGraphFromJSON(json['graph']),
    'stripped': json['stripped'],
  };
}

export function GetWorkflowExportResponseToJSON(value?: GetWorkflowExportResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    '$schema': value.$schema,
    'format': value.format,
    'exportVersion': value.exportVersion,
    'exportedAt': value.exportedAt,
    'name': value.name,
    'description': value.description,
    'tags': value.tags,
    'templateId': value.templateId,
    'graph': GetWorkflowExportResponseGraphToJSON(value.graph),
    'stripped': value.stripped,
  };
}

