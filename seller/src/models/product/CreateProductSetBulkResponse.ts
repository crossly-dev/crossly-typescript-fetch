import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkCrosspostResponseRefused,
  CreateListingBulkCrosspostResponseRefusedFromJSON,
  CreateListingBulkCrosspostResponseRefusedFromJSONTyped,
  CreateListingBulkCrosspostResponseRefusedToJSON,
} from '../listing/CreateListingBulkCrosspostResponseRefused.ts';

export interface CreateProductSetBulkResponse {
  bulkJobId?: string | null;
  listingCount: number;
  message: string;
  refused?: CreateListingBulkCrosspostResponseRefused | null;
}

export function CreateProductSetBulkResponseFromJSON(json: any): CreateProductSetBulkResponse {
  return CreateProductSetBulkResponseFromJSONTyped(json, false);
}

export function CreateProductSetBulkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductSetBulkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bulkJobId': !exists(json, 'bulkJobId') ? undefined : json['bulkJobId'],
    'listingCount': json['listingCount'],
    'message': json['message'],
    'refused': !exists(json, 'refused') ? undefined : CreateListingBulkCrosspostResponseRefusedFromJSON(json['refused']),
  };
}

export function CreateProductSetBulkResponseToJSON(value?: CreateProductSetBulkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bulkJobId': value.bulkJobId,
    'listingCount': value.listingCount,
    'message': value.message,
    'refused': CreateListingBulkCrosspostResponseRefusedToJSON(value.refused),
  };
}

