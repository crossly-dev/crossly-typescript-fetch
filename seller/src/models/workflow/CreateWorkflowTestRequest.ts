import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowRunOnRequestItems,
  CreateWorkflowRunOnRequestItemsFromJSON,
  CreateWorkflowRunOnRequestItemsFromJSONTyped,
  CreateWorkflowRunOnRequestItemsToJSON,
} from './CreateWorkflowRunOnRequestItems.ts';

export interface CreateWorkflowTestRequest {
  /**
   * A WorkflowGraph: { version: 1, nodes: [{ id, type, name, params, position }], edges: [{ id, source, sourcePort, target, targetPort }], notes?, settings? }. Node types and their params come from GET /v1/workflows/catalog.
   */
  graph?: { [key: string]: any; };
  /**
   * test (real) or dry (no changes).
   */
  mode?: CreateWorkflowTestRequestModeEnum;
  /**
   * Trigger node to start from (default: on.manual, else the first trigger).
   */
  triggerNodeId?: string;
  /**
   * Start the test at this node.
   */
  startNodeId?: string;
  /**
   * Stop the test after this node ("test step").
   */
  stopAfterNodeId?: string;
  /**
   * Trigger items { json } to test with.
   */
  triggerItems?: Array<CreateWorkflowRunOnRequestItems>;
}

export enum CreateWorkflowTestRequestModeEnum {
  Test = 'test',
  Dry = 'dry'
}

export function CreateWorkflowTestRequestFromJSON(json: any): CreateWorkflowTestRequest {
  return CreateWorkflowTestRequestFromJSONTyped(json, false);
}

export function CreateWorkflowTestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowTestRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'graph': !exists(json, 'graph') ? undefined : json['graph'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'triggerNodeId': !exists(json, 'triggerNodeId') ? undefined : json['triggerNodeId'],
    'startNodeId': !exists(json, 'startNodeId') ? undefined : json['startNodeId'],
    'stopAfterNodeId': !exists(json, 'stopAfterNodeId') ? undefined : json['stopAfterNodeId'],
    'triggerItems': !exists(json, 'triggerItems') ? undefined : ((json['triggerItems'] as Array<any>).map(CreateWorkflowRunOnRequestItemsFromJSON)),
  };
}

export function CreateWorkflowTestRequestToJSON(value?: CreateWorkflowTestRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'graph': value.graph,
    'mode': value.mode,
    'triggerNodeId': value.triggerNodeId,
    'startNodeId': value.startNodeId,
    'stopAfterNodeId': value.stopAfterNodeId,
    'triggerItems': value.triggerItems === undefined ? undefined : ((value.triggerItems as Array<any>).map(CreateWorkflowRunOnRequestItemsToJSON)),
  };
}

