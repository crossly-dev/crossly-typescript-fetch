import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryBulkLabelResponse {
  success: boolean;
  updated: number;
  bulkJobId: string;
}

export function CreateInventoryBulkLabelResponseFromJSON(json: any): CreateInventoryBulkLabelResponse {
  return CreateInventoryBulkLabelResponseFromJSONTyped(json, false);
}

export function CreateInventoryBulkLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryBulkLabelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'success': json['success'],
    'updated': json['updated'],
    'bulkJobId': json['bulkJobId'],
  };
}

export function CreateInventoryBulkLabelResponseToJSON(value?: CreateInventoryBulkLabelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'success': value.success,
    'updated': value.updated,
    'bulkJobId': value.bulkJobId,
  };
}

