import { exists, mapValues } from '../../runtime.ts';
export interface ListWorkflowApprovalsItemItems {
  json: { [key: string]: any; };
  /**
   * Index of the input item this one came from (lineage for $node("X") lookups across branches).
   */
  pairedItem?: number | null;
}

export function ListWorkflowApprovalsItemItemsFromJSON(json: any): ListWorkflowApprovalsItemItems {
  return ListWorkflowApprovalsItemItemsFromJSONTyped(json, false);
}

export function ListWorkflowApprovalsItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorkflowApprovalsItemItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'json': json['json'],
    'pairedItem': !exists(json, 'pairedItem') ? undefined : json['pairedItem'],
  };
}

export function ListWorkflowApprovalsItemItemsToJSON(value?: ListWorkflowApprovalsItemItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'json': value.json,
    'pairedItem': value.pairedItem,
  };
}

