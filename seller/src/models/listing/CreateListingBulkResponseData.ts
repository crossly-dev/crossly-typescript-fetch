import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkDuplicateResponseResultsError,
  CreateListingBulkDuplicateResponseResultsErrorFromJSON,
  CreateListingBulkDuplicateResponseResultsErrorFromJSONTyped,
  CreateListingBulkDuplicateResponseResultsErrorToJSON,
} from './CreateListingBulkDuplicateResponseResultsError.ts';

export interface CreateListingBulkResponseData {
  index: number;
  clientReferenceId?: string | null;
  status: CreateListingBulkResponseDataStatusEnum;
  httpStatus: number;
  listingId?: string | null;
  jobs?: Array<any> | null;
  skipped?: Array<any> | null;
  warnings?: Array<any> | null;
  error?: CreateListingBulkDuplicateResponseResultsError | null;
}

export enum CreateListingBulkResponseDataStatusEnum {
  Error = 'error',
  Created = 'created',
  Existing = 'existing'
}

export function CreateListingBulkResponseDataFromJSON(json: any): CreateListingBulkResponseData {
  return CreateListingBulkResponseDataFromJSONTyped(json, false);
}

export function CreateListingBulkResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
    'clientReferenceId': !exists(json, 'clientReferenceId') ? undefined : json['clientReferenceId'],
    'status': json['status'],
    'httpStatus': json['httpStatus'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'jobs': !exists(json, 'jobs') ? undefined : json['jobs'],
    'skipped': !exists(json, 'skipped') ? undefined : json['skipped'],
    'warnings': !exists(json, 'warnings') ? undefined : json['warnings'],
    'error': !exists(json, 'error') ? undefined : CreateListingBulkDuplicateResponseResultsErrorFromJSON(json['error']),
  };
}

export function CreateListingBulkResponseDataToJSON(value?: CreateListingBulkResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': value.index,
    'clientReferenceId': value.clientReferenceId,
    'status': value.status,
    'httpStatus': value.httpStatus,
    'listingId': value.listingId,
    'jobs': value.jobs,
    'skipped': value.skipped,
    'warnings': value.warnings,
    'error': CreateListingBulkDuplicateResponseResultsErrorToJSON(value.error),
  };
}

