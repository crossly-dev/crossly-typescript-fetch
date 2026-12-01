import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingProposalRequestGenerate,
  CreateListingProposalRequestGenerateFromJSON,
  CreateListingProposalRequestGenerateFromJSONTyped,
  CreateListingProposalRequestGenerateToJSON,
} from './CreateListingProposalRequestGenerate.ts';
import {
  CreateListingProposalRequestItems,
  CreateListingProposalRequestItemsFromJSON,
  CreateListingProposalRequestItemsFromJSONTyped,
  CreateListingProposalRequestItemsToJSON,
} from './CreateListingProposalRequestItems.ts';
import {
  CreateListingProposalRequestRows,
  CreateListingProposalRequestRowsFromJSON,
  CreateListingProposalRequestRowsFromJSONTyped,
  CreateListingProposalRequestRowsToJSON,
} from './CreateListingProposalRequestRows.ts';

export interface CreateListingProposalRequest {
  listingIds?: Array<string>;
  generate?: CreateListingProposalRequestGenerate;
  items?: Array<CreateListingProposalRequestItems>;
  rows?: Array<CreateListingProposalRequestRows>;
  label?: string;
}

export function CreateListingProposalRequestFromJSON(json: any): CreateListingProposalRequest {
  return CreateListingProposalRequestFromJSONTyped(json, false);
}

export function CreateListingProposalRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingIds': !exists(json, 'listingIds') ? undefined : json['listingIds'],
    'generate': !exists(json, 'generate') ? undefined : CreateListingProposalRequestGenerateFromJSON(json['generate']),
    'items': !exists(json, 'items') ? undefined : ((json['items'] as Array<any>).map(CreateListingProposalRequestItemsFromJSON)),
    'rows': !exists(json, 'rows') ? undefined : ((json['rows'] as Array<any>).map(CreateListingProposalRequestRowsFromJSON)),
    'label': !exists(json, 'label') ? undefined : json['label'],
  };
}

export function CreateListingProposalRequestToJSON(value?: CreateListingProposalRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingIds': value.listingIds,
    'generate': CreateListingProposalRequestGenerateToJSON(value.generate),
    'items': value.items === undefined ? undefined : ((value.items as Array<any>).map(CreateListingProposalRequestItemsToJSON)),
    'rows': value.rows === undefined ? undefined : ((value.rows as Array<any>).map(CreateListingProposalRequestRowsToJSON)),
    'label': value.label,
  };
}

