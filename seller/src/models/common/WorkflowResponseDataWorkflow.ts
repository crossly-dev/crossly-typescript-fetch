import { exists, mapValues } from '../../runtime.ts';
import {
  WorkflowResponseDataWorkflowGraph,
  WorkflowResponseDataWorkflowGraphFromJSON,
  WorkflowResponseDataWorkflowGraphFromJSONTyped,
  WorkflowResponseDataWorkflowGraphToJSON,
} from './WorkflowResponseDataWorkflowGraph.ts';

export interface WorkflowResponseDataWorkflow {
  id: string;
  name: string;
  description?: string | null;
  active: boolean;
  graph: WorkflowResponseDataWorkflowGraph;
  /**
   * Bumps on every save; a save names the version it edited (optimistic concurrency).
   */
  version: number;
  /**
   * Template the workflow was created from, for "update available" and analytics.
   */
  templateId?: string | null;
  tags: Array<string>;
  createdAt: string;
  updatedAt: string;
  lastRunAt?: string | null;
  lastRunStatus?: WorkflowResponseDataWorkflowLastRunStatusEnum;
  /**
   * Derived for list views: the trigger types and the node types in order.
   */
  triggerTypes: Array<string>;
  nodeTypes: Array<string>;
  /**
   * The surface that owns the graph ('offer-rules': an Inbox › Offers › Rules rule set compiles it). The canvas shows
   * a managed workflow read-only and the api refuses graph saves to it; absent or null = drawn by the seller.
   */
  managedBy?: string | null;
}

export enum WorkflowResponseDataWorkflowLastRunStatusEnum {
  Cancelled = 'cancelled',
  Failed = 'failed',
  Queued = 'queued',
  Running = 'running',
  Waiting = 'waiting',
  Succeeded = 'succeeded'
}

export function WorkflowResponseDataWorkflowFromJSON(json: any): WorkflowResponseDataWorkflow {
  return WorkflowResponseDataWorkflowFromJSONTyped(json, false);
}

export function WorkflowResponseDataWorkflowFromJSONTyped(json: any, ignoreDiscriminator: boolean): WorkflowResponseDataWorkflow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'active': json['active'],
    'graph': WorkflowResponseDataWorkflowGraphFromJSON(json['graph']),
    'version': json['version'],
    'templateId': !exists(json, 'templateId') ? undefined : json['templateId'],
    'tags': json['tags'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'lastRunAt': !exists(json, 'lastRunAt') ? undefined : json['lastRunAt'],
    'lastRunStatus': !exists(json, 'lastRunStatus') ? undefined : json['lastRunStatus'],
    'triggerTypes': json['triggerTypes'],
    'nodeTypes': json['nodeTypes'],
    'managedBy': !exists(json, 'managedBy') ? undefined : json['managedBy'],
  };
}

export function WorkflowResponseDataWorkflowToJSON(value?: WorkflowResponseDataWorkflow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'description': value.description,
    'active': value.active,
    'graph': WorkflowResponseDataWorkflowGraphToJSON(value.graph),
    'version': value.version,
    'templateId': value.templateId,
    'tags': value.tags,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'lastRunAt': value.lastRunAt,
    'lastRunStatus': value.lastRunStatus,
    'triggerTypes': value.triggerTypes,
    'nodeTypes': value.nodeTypes,
    'managedBy': value.managedBy,
  };
}

