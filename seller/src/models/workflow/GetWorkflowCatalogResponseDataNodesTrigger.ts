import { exists, mapValues } from '../../runtime.ts';
/**
 * Trigger-only: how the trigger fires.
 */
export interface GetWorkflowCatalogResponseDataNodesTrigger {
  /**
   * event   → fired by a domain event (fireTrigger / workflow trigger fanout)
   * schedule→ cron / interval / daily / weekly window
   * scan    → the scheduler finds entities that newly qualify (listing age, no views, unshipped after…), one item each
   * manual  → "Run" in the editor, "Run workflow" on selected listings/orders, or the API
   * webhook → an inbound HTTPS call to the workflow's webhook URL
   * workflow→ called by another workflow's flow.execute_workflow node, or a workflow-error trigger
   */
  source: GetWorkflowCatalogResponseDataNodesTriggerSourceEnum;
  /**
   * The event key fireTrigger uses (`listing.sold`); defaults to the node type without `on.`.
   */
  event?: string | null;
  /**
   * A representative payload for test runs and the editor's schema view when no real event exists yet.
   */
  sample: { [key: string]: any; };
}

export enum GetWorkflowCatalogResponseDataNodesTriggerSourceEnum {
  Schedule = 'schedule',
  Manual = 'manual',
  Workflow = 'workflow',
  Event = 'event',
  Scan = 'scan',
  Webhook = 'webhook'
}

export function GetWorkflowCatalogResponseDataNodesTriggerFromJSON(json: any): GetWorkflowCatalogResponseDataNodesTrigger {
  return GetWorkflowCatalogResponseDataNodesTriggerFromJSONTyped(json, false);
}

export function GetWorkflowCatalogResponseDataNodesTriggerFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowCatalogResponseDataNodesTrigger {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'source': json['source'],
    'event': !exists(json, 'event') ? undefined : json['event'],
    'sample': json['sample'],
  };
}

export function GetWorkflowCatalogResponseDataNodesTriggerToJSON(value?: GetWorkflowCatalogResponseDataNodesTrigger | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'source': value.source,
    'event': value.event,
    'sample': value.sample,
  };
}

