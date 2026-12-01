import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkUpdatePreviewResponseRejects,
  CreateListingBulkUpdatePreviewResponseRejectsFromJSON,
  CreateListingBulkUpdatePreviewResponseRejectsFromJSONTyped,
  CreateListingBulkUpdatePreviewResponseRejectsToJSON,
} from './CreateListingBulkUpdatePreviewResponseRejects.ts';
import {
  CreateListingBulkUpdatePreviewResponseRows,
  CreateListingBulkUpdatePreviewResponseRowsFromJSON,
  CreateListingBulkUpdatePreviewResponseRowsFromJSONTyped,
  CreateListingBulkUpdatePreviewResponseRowsToJSON,
} from './CreateListingBulkUpdatePreviewResponseRows.ts';

export interface CreateListingBulkUpdatePreviewResponse {
  matched: number;
  rows: Array<CreateListingBulkUpdatePreviewResponseRows>;
  rejects: CreateListingBulkUpdatePreviewResponseRejects;
  /**
   * Rows checked for refusals (at most BULK_PREVIEW_SCAN_MAX); `partial` when the selection is larger.
   */
  scanned: number;
  partial: boolean;
}

export function CreateListingBulkUpdatePreviewResponseFromJSON(json: any): CreateListingBulkUpdatePreviewResponse {
  return CreateListingBulkUpdatePreviewResponseFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'matched': json['matched'],
    'rows': ((json['rows'] as Array<any>).map(CreateListingBulkUpdatePreviewResponseRowsFromJSON)),
    'rejects': CreateListingBulkUpdatePreviewResponseRejectsFromJSON(json['rejects']),
    'scanned': json['scanned'],
    'partial': json['partial'],
  };
}

export function CreateListingBulkUpdatePreviewResponseToJSON(value?: CreateListingBulkUpdatePreviewResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'matched': value.matched,
    'rows': ((value.rows as Array<any>).map(CreateListingBulkUpdatePreviewResponseRowsToJSON)),
    'rejects': CreateListingBulkUpdatePreviewResponseRejectsToJSON(value.rejects),
    'scanned': value.scanned,
    'partial': value.partial,
  };
}

