import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryBulkArchiveResponse {
  success: boolean;
  archived: number;
  bulkJobId: string;
}

export function CreateInventoryBulkArchiveResponseFromJSON(json: any): CreateInventoryBulkArchiveResponse {
  return CreateInventoryBulkArchiveResponseFromJSONTyped(json, false);
}

export function CreateInventoryBulkArchiveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryBulkArchiveResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'success': json['success'],
    'archived': json['archived'],
    'bulkJobId': json['bulkJobId'],
  };
}

export function CreateInventoryBulkArchiveResponseToJSON(value?: CreateInventoryBulkArchiveResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'success': value.success,
    'archived': value.archived,
    'bulkJobId': value.bulkJobId,
  };
}

