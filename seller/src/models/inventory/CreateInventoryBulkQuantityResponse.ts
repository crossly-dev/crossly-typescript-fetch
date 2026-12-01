import { exists, mapValues } from '../../runtime.ts';
export interface CreateInventoryBulkQuantityResponse {
  /**
   * Rows whose available stock actually changed.
   */
  affected: number;
  /**
   * Ids that did not move. Either they were already at that number, or they
   * aren't this seller's. The two are deliberately not distinguished: telling
   * a caller "that id isn't yours" confirms the id exists.
   */
  skipped: number;
  /**
   * Watchable job for the marketplace fan-out, when one was started.
   */
  bulkJobId?: string | null;
}

export function CreateInventoryBulkQuantityResponseFromJSON(json: any): CreateInventoryBulkQuantityResponse {
  return CreateInventoryBulkQuantityResponseFromJSONTyped(json, false);
}

export function CreateInventoryBulkQuantityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryBulkQuantityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'affected': json['affected'],
    'skipped': json['skipped'],
    'bulkJobId': !exists(json, 'bulkJobId') ? undefined : json['bulkJobId'],
  };
}

export function CreateInventoryBulkQuantityResponseToJSON(value?: CreateInventoryBulkQuantityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'affected': value.affected,
    'skipped': value.skipped,
    'bulkJobId': value.bulkJobId,
  };
}

