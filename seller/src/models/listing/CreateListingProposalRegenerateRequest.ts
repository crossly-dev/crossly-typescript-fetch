import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingProposalRegenerateRequest {
  instructions: string;
  itemIds?: Array<string>;
}

export function CreateListingProposalRegenerateRequestFromJSON(json: any): CreateListingProposalRegenerateRequest {
  return CreateListingProposalRegenerateRequestFromJSONTyped(json, false);
}

export function CreateListingProposalRegenerateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingProposalRegenerateRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'instructions': json['instructions'],
    'itemIds': !exists(json, 'itemIds') ? undefined : json['itemIds'],
  };
}

export function CreateListingProposalRegenerateRequestToJSON(value?: CreateListingProposalRegenerateRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'instructions': value.instructions,
    'itemIds': value.itemIds,
  };
}

