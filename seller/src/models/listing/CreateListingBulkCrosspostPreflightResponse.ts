import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingBulkCrosspostPreflightResponseAccounts,
  CreateListingBulkCrosspostPreflightResponseAccountsFromJSON,
  CreateListingBulkCrosspostPreflightResponseAccountsFromJSONTyped,
  CreateListingBulkCrosspostPreflightResponseAccountsToJSON,
} from './CreateListingBulkCrosspostPreflightResponseAccounts.ts';
import {
  CreateListingBulkCrosspostPreflightResponseSample,
  CreateListingBulkCrosspostPreflightResponseSampleFromJSON,
  CreateListingBulkCrosspostPreflightResponseSampleFromJSONTyped,
  CreateListingBulkCrosspostPreflightResponseSampleToJSON,
} from './CreateListingBulkCrosspostPreflightResponseSample.ts';

export interface CreateListingBulkCrosspostPreflightResponse {
  /**
   * The selection after the filters.
   */
  matched: number;
  sample?: CreateListingBulkCrosspostPreflightResponseSample | null;
  accounts: Array<CreateListingBulkCrosspostPreflightResponseAccounts>;
}

export function CreateListingBulkCrosspostPreflightResponseFromJSON(json: any): CreateListingBulkCrosspostPreflightResponse {
  return CreateListingBulkCrosspostPreflightResponseFromJSONTyped(json, false);
}

export function CreateListingBulkCrosspostPreflightResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkCrosspostPreflightResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'matched': json['matched'],
    'sample': !exists(json, 'sample') ? undefined : CreateListingBulkCrosspostPreflightResponseSampleFromJSON(json['sample']),
    'accounts': ((json['accounts'] as Array<any>).map(CreateListingBulkCrosspostPreflightResponseAccountsFromJSON)),
  };
}

export function CreateListingBulkCrosspostPreflightResponseToJSON(value?: CreateListingBulkCrosspostPreflightResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'matched': value.matched,
    'sample': CreateListingBulkCrosspostPreflightResponseSampleToJSON(value.sample),
    'accounts': ((value.accounts as Array<any>).map(CreateListingBulkCrosspostPreflightResponseAccountsToJSON)),
  };
}

