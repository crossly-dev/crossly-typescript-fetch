import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingProposalApplyRequest {
  itemIds?: Array<string>;
  all?: boolean;
}

export function CreateListingProposalApplyRequestFromJSON(json: any): CreateListingProposalApplyRequest {
  return CreateListingProposalApplyRequestFromJSONTyped(json, false);
}

export function CreateListingProposalApplyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalApplyRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'itemIds': !exists(json, 'itemIds') ? undefined : json['itemIds'],
    'all': !exists(json, 'all') ? undefined : json['all'],
  };
}

export function CreateListingProposalApplyRequestToJSON(value?: CreateListingProposalApplyRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'itemIds': value.itemIds,
    'all': value.all,
  };
}

