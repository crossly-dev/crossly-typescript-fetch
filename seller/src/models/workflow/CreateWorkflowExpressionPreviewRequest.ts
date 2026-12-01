import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorkflowExpressionPreviewRequest {
  /**
   * The param value: any JSON; strings may hold {{ }} expressions.
   */
  value?: any | null;
  /**
   * The item ($json).
   */
  item?: { [key: string]: any; };
  /**
   * The trigger item ($trigger).
   */
  trigger?: { [key: string]: any; };
  /**
   * Node display name → that node's output items, for $node("Name").
   */
  nodes?: { [key: string]: any; };
  /**
   * Read $node() items and $trigger from this stored run.
   */
  runId?: string;
  /**
   * Use this workflow's vars and timezone.
   */
  workflowId?: string;
  /**
   * Index of the item ($itemIndex).
   */
  itemIndex?: number;
  /**
   * Extra $vars.
   */
  vars?: { [key: string]: any; };
  /**
   * IANA zone for $now / $today.
   */
  timezone?: string;
}

export function CreateWorkflowExpressionPreviewRequestFromJSON(json: any): CreateWorkflowExpressionPreviewRequest {
  return CreateWorkflowExpressionPreviewRequestFromJSONTyped(json, false);
}

export function CreateWorkflowExpressionPreviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowExpressionPreviewRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'value': !exists(json, 'value') ? undefined : json['value'],
    'item': !exists(json, 'item') ? undefined : json['item'],
    'trigger': !exists(json, 'trigger') ? undefined : json['trigger'],
    'nodes': !exists(json, 'nodes') ? undefined : json['nodes'],
    'runId': !exists(json, 'runId') ? undefined : json['runId'],
    'workflowId': !exists(json, 'workflowId') ? undefined : json['workflowId'],
    'itemIndex': !exists(json, 'itemIndex') ? undefined : json['itemIndex'],
    'vars': !exists(json, 'vars') ? undefined : json['vars'],
    'timezone': !exists(json, 'timezone') ? undefined : json['timezone'],
  };
}

export function CreateWorkflowExpressionPreviewRequestToJSON(value?: CreateWorkflowExpressionPreviewRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'value': value.value,
    'item': value.item,
    'trigger': value.trigger,
    'nodes': value.nodes,
    'runId': value.runId,
    'workflowId': value.workflowId,
    'itemIndex': value.itemIndex,
    'vars': value.vars,
    'timezone': value.timezone,
  };
}

