import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateOrderAssigneeResponseAssignments,
  UpdateOrderAssigneeResponseAssignmentsFromJSON,
  UpdateOrderAssigneeResponseAssignmentsFromJSONTyped,
  UpdateOrderAssigneeResponseAssignmentsToJSON,
} from './UpdateOrderAssigneeResponseAssignments.ts';

export interface UpdateOrderAssigneeResponse {
  entity: UpdateOrderAssigneeResponseEntityEnum;
  /**
   * Records whose assignee changed.
   */
  updated: number;
  /**
   * Ids named that are not this account's (or do not exist): left alone.
   */
  notFound: Array<string>;
  /**
   * The assignee each changed record now has.
   */
  assignments: Array<UpdateOrderAssigneeResponseAssignments>;
}

export enum UpdateOrderAssigneeResponseEntityEnum {
  Listing = 'listing',
  Order = 'order',
  Return = 'return',
  InventoryItem = 'inventory_item'
}

export function UpdateOrderAssigneeResponseFromJSON(json: any): UpdateOrderAssigneeResponse {
  return UpdateOrderAssigneeResponseFromJSONTyped(json, false);
}

export function UpdateOrderAssigneeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateOrderAssigneeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'entity': json['entity'],
    'updated': json['updated'],
    'notFound': json['notFound'],
    'assignments': ((json['assignments'] as Array<any>).map(UpdateOrderAssigneeResponseAssignmentsFromJSON)),
  };
}

export function UpdateOrderAssigneeResponseToJSON(value?: UpdateOrderAssigneeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'entity': value.entity,
    'updated': value.updated,
    'notFound': value.notFound,
    'assignments': ((value.assignments as Array<any>).map(UpdateOrderAssigneeResponseAssignmentsToJSON)),
  };
}

