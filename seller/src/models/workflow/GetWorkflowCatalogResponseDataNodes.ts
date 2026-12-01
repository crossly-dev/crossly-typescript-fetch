import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorkflowCatalogResponseDataNodesTrigger,
  GetWorkflowCatalogResponseDataNodesTriggerFromJSON,
  GetWorkflowCatalogResponseDataNodesTriggerFromJSONTyped,
  GetWorkflowCatalogResponseDataNodesTriggerToJSON,
} from './GetWorkflowCatalogResponseDataNodesTrigger.ts';

export interface GetWorkflowCatalogResponseDataNodes {
  /**
   * Key, `<namespace>.<verb>` — triggers start with `on.`, flow nodes `flow.`, data nodes `data.`, lookups `get.`/`find.`.
   */
  type: string;
  kind: GetWorkflowCatalogResponseDataNodesKindEnum;
  group: GetWorkflowCatalogResponseDataNodesGroupEnum;
  label: string;
  /**
   * One line, plain language, for the picker.
   */
  description: string;
  /**
   * lucide-react icon name (kebab-case), e.g. `tag`, `truck`, `git-branch`.
   */
  icon: string;
  /**
   * Search aliases for the picker ("markdown", "discount" for a sale).
   */
  keywords?: Array<string> | null;
  risk: GetWorkflowCatalogResponseDataNodesRiskEnum;
  itemMode: GetWorkflowCatalogResponseDataNodesItemModeEnum;
  /**
   * Input ports. Triggers: []. Most nodes: [{id:'main'}]. Merge: in_0..in_n (see dynamicPorts).
   */
  inputs: Array<{ [key: string]: any; }>;
  /**
   * Static output ports. A node with dynamic ports (switch cases) declares them through dynamicPorts.
   */
  outputs: Array<{ [key: string]: any; }>;
  /**
   * Ports computed from params (flow.switch cases, flow.merge input count). Pure, shared by engine and editor.
   */
  dynamicPorts?: GetWorkflowCatalogResponseDataNodesDynamicPortsEnum;
  params: Array<{ [key: string]: any; }>;
  /**
   * The fields of each output item (for the editor's variable picker and schema view). Per port; `*` = all ports.
   */
  outputSchema: { [key: string]: any; };
  /**
   * A feature/plan gate key (lib/plan-limits) checked at save and at run.
   */
  plan?: string | null;
  trigger?: GetWorkflowCatalogResponseDataNodesTrigger | null;
  /**
   * Legacy automation catalog id this node replaces (rules/chains migration + v1 compatibility).
   */
  legacyId?: string | null;
  /**
   * Shown in the picker but not yet runnable (a capture or an approval is missing).
   */
  status?: GetWorkflowCatalogResponseDataNodesStatusEnum;
}

export enum GetWorkflowCatalogResponseDataNodesKindEnum {
  Data = 'data',
  Action = 'action',
  Trigger = 'trigger',
  Read = 'read',
  Flow = 'flow'
}/**
*/
export enum GetWorkflowCatalogResponseDataNodesGroupEnum {
  Data = 'data',
  Sales = 'sales',
  Listings = 'listings',
  Storefront = 'storefront',
  Inventory = 'inventory',
  Orders = 'orders',
  Shipping = 'shipping',
  Account = 'account',
  Offers = 'offers',
  Inbox = 'inbox',
  Notify = 'notify',
  Integrations = 'integrations',
  Flow = 'flow',
  Triggers = 'triggers',
  Pricing = 'pricing',
  Social = 'social',
  Ai = 'ai',
  Money = 'money',
  Lookup = 'lookup'
}/**
*/
export enum GetWorkflowCatalogResponseDataNodesRiskEnum {
  Read = 'read',
  Money = 'money',
  Write = 'write',
  Destructive = 'destructive'
}/**
*/
export enum GetWorkflowCatalogResponseDataNodesItemModeEnum {
  PerItem = 'perItem',
  Batch = 'batch'
}/**
*/
export enum GetWorkflowCatalogResponseDataNodesDynamicPortsEnum {
  SwitchCases = 'switch_cases',
  MergeInputs = 'merge_inputs',
  AbSplit = 'ab_split'
}/**
*/
export enum GetWorkflowCatalogResponseDataNodesStatusEnum {
  Beta = 'beta',
  Ready = 'ready'
}

export function GetWorkflowCatalogResponseDataNodesFromJSON(json: any): GetWorkflowCatalogResponseDataNodes {
  return GetWorkflowCatalogResponseDataNodesFromJSONTyped(json, false);
}

export function GetWorkflowCatalogResponseDataNodesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorkflowCatalogResponseDataNodes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'kind': json['kind'],
    'group': json['group'],
    'label': json['label'],
    'description': json['description'],
    'icon': json['icon'],
    'keywords': !exists(json, 'keywords') ? undefined : json['keywords'],
    'risk': json['risk'],
    'itemMode': json['itemMode'],
    'inputs': json['inputs'],
    'outputs': json['outputs'],
    'dynamicPorts': !exists(json, 'dynamicPorts') ? undefined : json['dynamicPorts'],
    'params': json['params'],
    'outputSchema': json['outputSchema'],
    'plan': !exists(json, 'plan') ? undefined : json['plan'],
    'trigger': !exists(json, 'trigger') ? undefined : GetWorkflowCatalogResponseDataNodesTriggerFromJSON(json['trigger']),
    'legacyId': !exists(json, 'legacyId') ? undefined : json['legacyId'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function GetWorkflowCatalogResponseDataNodesToJSON(value?: GetWorkflowCatalogResponseDataNodes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'kind': value.kind,
    'group': value.group,
    'label': value.label,
    'description': value.description,
    'icon': value.icon,
    'keywords': value.keywords,
    'risk': value.risk,
    'itemMode': value.itemMode,
    'inputs': value.inputs,
    'outputs': value.outputs,
    'dynamicPorts': value.dynamicPorts,
    'params': value.params,
    'outputSchema': value.outputSchema,
    'plan': value.plan,
    'trigger': GetWorkflowCatalogResponseDataNodesTriggerToJSON(value.trigger),
    'legacyId': value.legacyId,
    'status': value.status,
  };
}

