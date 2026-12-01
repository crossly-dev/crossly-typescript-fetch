import { exists, mapValues } from '../../runtime.ts';
export interface GetWorkflowExportResponseGraphNodes {
  /**
   * Stable id, `[a-z0-9_-]{1,40}`, unique in the graph. Edges reference it.
   */
  id: string;
  /**
   * A node type key from the catalog, e.g. `on.listing.sold`, `listing.price_drop`, `flow.if`.
   */
  type: string;
  /**
   * Display name, unique in the graph (case-insensitive). Expressions reference it: $node("Price drop").
   */
  name: string;
  /**
   * Param values keyed by ParamSpec.key. A value may be an expression string.
   */
  params: { [key: string]: any; };
  position: { [key: string]: any; };
  disabled?: boolean | null;
  notes?: string | null;
  /**
   * Per-node retry on a thrown/transient error.
   */
  retry?: { [key: string]: any; } | null;
  timeoutMs?: number | null;
  /**
   * inherit  → the workflow setting (default stop)
   * stop     → the run fails
   * continue → the failed items pass through on the main output with `$json.error`
   * error_output → the failed items go out of the node's `error` port (the port appears on the canvas)
   */
  onError?: GetWorkflowExportResponseGraphNodesOnErrorEnum;
  /**
   * Run the node once even if it receives several items (the first item is $json). Overrides itemMode perItem.
   */
  executeOnce?: boolean | null;
  /**
   * Test data the editor pins on a node: test runs use it instead of executing the node. Never used by live runs.
   */
  pinnedData?: Array<{ [key: string]: any; }> | null;
}

export enum GetWorkflowExportResponseGraphNodesOnErrorEnum {
  Continue = 'continue',
  Inherit = 'inherit',
  Stop = 'stop',
  ErrorOutput = 'error_output'
}

export function GetWorkflowExportResponseGraphNodesFromJSON(json: any): GetWorkflowExportResponseGraphNodes {
  return GetWorkflowExportResponseGraphNodesFromJSONTyped(json, false);
}

export function GetWorkflowExportResponseGraphNodesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowExportResponseGraphNodes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'type': json['type'],
    'name': json['name'],
    'params': json['params'],
    'position': json['position'],
    'disabled': !exists(json, 'disabled') ? undefined : json['disabled'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'retry': !exists(json, 'retry') ? undefined : json['retry'],
    'timeoutMs': !exists(json, 'timeoutMs') ? undefined : json['timeoutMs'],
    'onError': !exists(json, 'onError') ? undefined : json['onError'],
    'executeOnce': !exists(json, 'executeOnce') ? undefined : json['executeOnce'],
    'pinnedData': !exists(json, 'pinnedData') ? undefined : json['pinnedData'],
  };
}

export function GetWorkflowExportResponseGraphNodesToJSON(value?: GetWorkflowExportResponseGraphNodes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'type': value.type,
    'name': value.name,
    'params': value.params,
    'position': value.position,
    'disabled': value.disabled,
    'notes': value.notes,
    'retry': value.retry,
    'timeoutMs': value.timeoutMs,
    'onError': value.onError,
    'executeOnce': value.executeOnce,
    'pinnedData': value.pinnedData,
  };
}

