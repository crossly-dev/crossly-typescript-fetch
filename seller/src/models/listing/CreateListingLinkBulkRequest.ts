import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingLinkRequest,
  CreateListingLinkRequestFromJSON,
  CreateListingLinkRequestFromJSONTyped,
  CreateListingLinkRequestToJSON,
} from './CreateListingLinkRequest.ts';

export interface CreateListingLinkBulkRequest {
  items: Array<CreateListingLinkRequest>;
}

export function CreateListingLinkBulkRequestFromJSON(json: any): CreateListingLinkBulkRequest {
  return CreateListingLinkBulkRequestFromJSONTyped(json, false);
}

export function CreateListingLinkBulkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingLinkBulkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': ((json['items'] as Array<any>).map(CreateListingLinkRequestFromJSON)),
  };
}

export function CreateListingLinkBulkRequestToJSON(value?: CreateListingLinkBulkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': ((value.items as Array<any>).map(CreateListingLinkRequestToJSON)),
  };
}

