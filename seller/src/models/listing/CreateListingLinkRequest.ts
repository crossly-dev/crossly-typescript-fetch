import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingLinkRequestSnapshot,
  CreateListingLinkRequestSnapshotFromJSON,
  CreateListingLinkRequestSnapshotFromJSONTyped,
  CreateListingLinkRequestSnapshotToJSON,
} from './CreateListingLinkRequestSnapshot.ts';

export interface CreateListingLinkRequest {
  platform: string;
  externalId: string;
  crosslyListingId?: string;
  snapshot?: CreateListingLinkRequestSnapshot;
  sequence?: number;
}

export function CreateListingLinkRequestFromJSON(json: any): CreateListingLinkRequest {
  return CreateListingLinkRequestFromJSONTyped(json, false);
}

export function CreateListingLinkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingLinkRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'externalId': json['externalId'],
    'crosslyListingId': !exists(json, 'crosslyListingId') ? undefined : json['crosslyListingId'],
    'snapshot': !exists(json, 'snapshot') ? undefined : CreateListingLinkRequestSnapshotFromJSON(json['snapshot']),
    'sequence': !exists(json, 'sequence') ? undefined : json['sequence'],
  };
}

export function CreateListingLinkRequestToJSON(value?: CreateListingLinkRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'externalId': value.externalId,
    'crosslyListingId': value.crosslyListingId,
    'snapshot': CreateListingLinkRequestSnapshotToJSON(value.snapshot),
    'sequence': value.sequence,
  };
}

