import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingLinkResponseManagement,
  CreateListingLinkResponseManagementFromJSON,
  CreateListingLinkResponseManagementFromJSONTyped,
  CreateListingLinkResponseManagementToJSON,
} from './CreateListingLinkResponseManagement.ts';

export interface CreateListingLinkResponse {
  outcome: CreateListingLinkResponseOutcomeEnum;
  listingId: string;
  platformListingId: string;
  /**
   * True when a new Crossly listing was created (false = attached to an existing one).
   */
  created: boolean;
  management: CreateListingLinkResponseManagement;
}

export enum CreateListingLinkResponseOutcomeEnum {
  Linked = 'linked',
  AlreadyLinked = 'already_linked'
}

export function CreateListingLinkResponseFromJSON(json: any): CreateListingLinkResponse {
  return CreateListingLinkResponseFromJSONTyped(json, false);
}

export function CreateListingLinkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingLinkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'outcome': json['outcome'],
    'listingId': json['listingId'],
    'platformListingId': json['platformListingId'],
    'created': json['created'],
    'management': CreateListingLinkResponseManagementFromJSON(json['management']),
  };
}

export function CreateListingLinkResponseToJSON(value?: CreateListingLinkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'outcome': value.outcome,
    'listingId': value.listingId,
    'platformListingId': value.platformListingId,
    'created': value.created,
    'management': CreateListingLinkResponseManagementToJSON(value.management),
  };
}

