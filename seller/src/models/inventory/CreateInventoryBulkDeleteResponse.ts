import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInventoryBulkDeleteResponseRefused,
  CreateInventoryBulkDeleteResponseRefusedFromJSON,
  CreateInventoryBulkDeleteResponseRefusedFromJSONTyped,
  CreateInventoryBulkDeleteResponseRefusedToJSON,
} from './CreateInventoryBulkDeleteResponseRefused.ts';

export interface CreateInventoryBulkDeleteResponse {
  deleted: number;
  deletedIds: Array<string>;
  /**
   * Items NOT deleted: a live listing Crossly may not end (action authority).
   */
  refused: Array<CreateInventoryBulkDeleteResponseRefused>;
  /**
   * Live rows handed to their managing app as delist commands.
   */
  relayed: number;
  bulkJobId: string;
  success: boolean;
}

export function CreateInventoryBulkDeleteResponseFromJSON(json: any): CreateInventoryBulkDeleteResponse {
  return CreateInventoryBulkDeleteResponseFromJSONTyped(json, false);
}

export function CreateInventoryBulkDeleteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryBulkDeleteResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deleted': json['deleted'],
    'deletedIds': json['deletedIds'],
    'refused': ((json['refused'] as Array<any>).map(CreateInventoryBulkDeleteResponseRefusedFromJSON)),
    'relayed': json['relayed'],
    'bulkJobId': json['bulkJobId'],
    'success': json['success'],
  };
}

export function CreateInventoryBulkDeleteResponseToJSON(value?: CreateInventoryBulkDeleteResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deleted': value.deleted,
    'deletedIds': value.deletedIds,
    'refused': ((value.refused as Array<any>).map(CreateInventoryBulkDeleteResponseRefusedToJSON)),
    'relayed': value.relayed,
    'bulkJobId': value.bulkJobId,
    'success': value.success,
  };
}

