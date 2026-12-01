import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkUpdateRequestRows,
  CreateListingBulkUpdateRequestRowsFromJSON,
  CreateListingBulkUpdateRequestRowsFromJSONTyped,
  CreateListingBulkUpdateRequestRowsToJSON,
} from './CreateListingBulkUpdateRequestRows.ts';

export interface CreateListingBulkUpdateRequest {
  rows: Array<CreateListingBulkUpdateRequestRows>;
}

export function CreateListingBulkUpdateRequestFromJSON(json: any): CreateListingBulkUpdateRequest {
  return CreateListingBulkUpdateRequestFromJSONTyped(json, false);
}

export function CreateListingBulkUpdateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rows': ((json['rows'] as Array<any>).map(CreateListingBulkUpdateRequestRowsFromJSON)),
  };
}

export function CreateListingBulkUpdateRequestToJSON(value?: CreateListingBulkUpdateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rows': ((value.rows as Array<any>).map(CreateListingBulkUpdateRequestRowsToJSON)),
  };
}

