import { exists, mapValues } from '../../runtime.ts';
export interface CreateIntegrationQuickbookStartResponseDataLastSyncCounts {
  posted: number;
  updated: number;
  failed: number;
  /**
   * Sales newly assigned to a document in this run.
   */
  salesAssigned: number;
}

export function CreateIntegrationQuickbookStartResponseDataLastSyncCountsFromJSON(json: any): CreateIntegrationQuickbookStartResponseDataLastSyncCounts {
  return CreateIntegrationQuickbookStartResponseDataLastSyncCountsFromJSONTyped(json, false);
}

export function CreateIntegrationQuickbookStartResponseDataLastSyncCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationQuickbookStartResponseDataLastSyncCounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'posted': json['posted'],
    'updated': json['updated'],
    'failed': json['failed'],
    'salesAssigned': json['salesAssigned'],
  };
}

export function CreateIntegrationQuickbookStartResponseDataLastSyncCountsToJSON(value?: CreateIntegrationQuickbookStartResponseDataLastSyncCounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'posted': value.posted,
    'updated': value.updated,
    'failed': value.failed,
    'salesAssigned': value.salesAssigned,
  };
}

