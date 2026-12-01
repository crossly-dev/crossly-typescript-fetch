import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWorkflowRunOnRequestItems,
  CreateWorkflowRunOnRequestItemsFromJSON,
  CreateWorkflowRunOnRequestItemsFromJSONTyped,
  CreateWorkflowRunOnRequestItemsToJSON,
} from './CreateWorkflowRunOnRequestItems.ts';

export interface CreateWorkflowRunOnRequest {
  /**
   * The workflow to run.
   */
  workflowId: string;
  /**
   * Trigger items `{ json }` to run with (one run, these items).
   */
  items?: Array<CreateWorkflowRunOnRequestItems>;
  /**
   * Run once with one item per listing.
   */
  listingIds?: Array<string>;
  /**
   * Run once with one item per order.
   */
  orderIds?: Array<string>;
  /**
   * Run once with one item per inventory item.
   */
  inventoryItemIds?: Array<string>;
  /**
   * The trigger node to start from when the workflow has several.
   */
  triggerNodeId?: string;
}

export function CreateWorkflowRunOnRequestFromJSON(json: any): CreateWorkflowRunOnRequest {
  return CreateWorkflowRunOnRequestFromJSONTyped(json, false);
}

export function CreateWorkflowRunOnRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorkflowRunOnRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'workflowId': json['workflowId'],
    'items': !exists(json, 'items') ? undefined : ((json['items'] as Array<any>).map(CreateWorkflowRunOnRequestItemsFromJSON)),
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'orderIds': !exists(json, 'orderIds') ? undefined : json['orderIds'],
    'inventoryItemIds': !exists(json, 'inventoryItemIds') ? undefined : json['inventoryItemIds'],
    'triggerNodeId': !exists(json, 'triggerNodeId') ? undefined : json['triggerNodeId'],
  };
}

export function CreateWorkflowRunOnRequestToJSON(value?: CreateWorkflowRunOnRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'workflowId': value.workflowId,
    'items': value.items === undefined ? undefined : ((value.items as Array<any>).map(CreateWorkflowRunOnRequestItemsToJSON)),
    'listingIds': value.listingIds,
    'orderIds': value.orderIds,
    'inventoryItemIds': value.inventoryItemIds,
    'triggerNodeId': value.triggerNodeId,
  };
}

