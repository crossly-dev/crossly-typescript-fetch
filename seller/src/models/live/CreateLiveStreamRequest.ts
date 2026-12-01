import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLiveStreamRequestFromVault,
  CreateLiveStreamRequestFromVaultFromJSON,
  CreateLiveStreamRequestFromVaultFromJSONTyped,
  CreateLiveStreamRequestFromVaultToJSON,
} from './CreateLiveStreamRequestFromVault.ts';
import {
  UpdateLiveStreamPromoteRequest,
  UpdateLiveStreamPromoteRequestFromJSON,
  UpdateLiveStreamPromoteRequestFromJSONTyped,
  UpdateLiveStreamPromoteRequestToJSON,
} from './UpdateLiveStreamPromoteRequest.ts';

export interface CreateLiveStreamRequest {
  title: string;
  scheduledAt: string;
  description?: string;
  coverImageUrl?: string;
  category?: string;
  platformListingIds?: Array<string>;
  /**
   * Which of those ship from your Crossly vault (each listing's item needs a unit you sent in).
   */
  fromVault?: Array<CreateLiveStreamRequestFromVault>;
  promote?: UpdateLiveStreamPromoteRequest;
}

export function CreateLiveStreamRequestFromJSON(json: any): CreateLiveStreamRequest {
  return CreateLiveStreamRequestFromJSONTyped(json, false);
}

export function CreateLiveStreamRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'scheduledAt': json['scheduledAt'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'category': !exists(json, 'category') ? undefined : json['category'],
    'platformListingIds': !exists(json, 'platformListingIds') ? undefined : json['platformListingIds'],
    'fromVault': !exists(json, 'fromVault') ? undefined : ((json['fromVault'] as Array<any>).map(CreateLiveStreamRequestFromVaultFromJSON)),
    'promote': !exists(json, 'promote') ? undefined : UpdateLiveStreamPromoteRequestFromJSON(json['promote']),
  };
}

export function CreateLiveStreamRequestToJSON(value?: CreateLiveStreamRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'scheduledAt': value.scheduledAt,
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'category': value.category,
    'platformListingIds': value.platformListingIds,
    'fromVault': value.fromVault === undefined ? undefined : ((value.fromVault as Array<any>).map(CreateLiveStreamRequestFromVaultToJSON)),
    'promote': UpdateLiveStreamPromoteRequestToJSON(value.promote),
  };
}

