import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingMergeRequest {
  keepListingId: string;
  mergeListingIds: Array<string>;
}

export function CreateListingMergeRequestFromJSON(json: any): CreateListingMergeRequest {
  return CreateListingMergeRequestFromJSONTyped(json, false);
}

export function CreateListingMergeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingMergeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'keepListingId': json['keepListingId'],
    'mergeListingIds': json['mergeListingIds'],
  };
}

export function CreateListingMergeRequestToJSON(value?: CreateListingMergeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'keepListingId': value.keepListingId,
    'mergeListingIds': value.mergeListingIds,
  };
}

