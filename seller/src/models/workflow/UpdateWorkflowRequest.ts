import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorkflowRequest {
  /**
   * The version you read (WorkflowRecord.version).
   */
  version: number;
  /**
   * New name.
   */
  name?: string;
  /**
   * New description.
   */
  description?: string | null;
  /**
   * Replaces the tags.
   */
  tags?: Array<string>;
  /**
   * A WorkflowGraph: { version: 1, nodes: [{ id, type, name, params, position }], edges: [{ id, source, sourcePort, target, targetPort }], notes?, settings? }. Node types and their params come from GET /v1/workflows/catalog.
   */
  graph?: { [key: string]: any; };
}

export function UpdateWorkflowRequestFromJSON(json: any): UpdateWorkflowRequest {
  return UpdateWorkflowRequestFromJSONTyped(json, false);
}

export function UpdateWorkflowRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorkflowRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'version': json['version'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'tags': !exists(json, 'tags') ? undefined : json['tags'],
    'graph': !exists(json, 'graph') ? undefined : json['graph'],
  };
}

export function UpdateWorkflowRequestToJSON(value?: UpdateWorkflowRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'version': value.version,
    'name': value.name,
    'description': value.description,
    'tags': value.tags,
    'graph': value.graph,
  };
}

