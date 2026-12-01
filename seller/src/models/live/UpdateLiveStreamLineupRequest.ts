import { exists, mapValues } from '../../runtime.ts';
import {
  CreateLiveStreamRequestFromVault,
  CreateLiveStreamRequestFromVaultFromJSON,
  CreateLiveStreamRequestFromVaultFromJSONTyped,
  CreateLiveStreamRequestFromVaultToJSON,
} from './CreateLiveStreamRequestFromVault.ts';

export interface UpdateLiveStreamLineupRequest {
  platformListingIds: Array<string>;
  fromVault?: Array<CreateLiveStreamRequestFromVault>;
}

export function UpdateLiveStreamLineupRequestFromJSON(json: any): UpdateLiveStreamLineupRequest {
  return UpdateLiveStreamLineupRequestFromJSONTyped(json, false);
}

export function UpdateLiveStreamLineupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLiveStreamLineupRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingIds': json['platformListingIds'],
    'fromVault': !exists(json, 'fromVault') ? undefined : ((json['fromVault'] as Array<any>).map(CreateLiveStreamRequestFromVaultFromJSON)),
  };
}

export function UpdateLiveStreamLineupRequestToJSON(value?: UpdateLiveStreamLineupRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingIds': value.platformListingIds,
    'fromVault': value.fromVault === undefined ? undefined : ((value.fromVault as Array<any>).map(CreateLiveStreamRequestFromVaultToJSON)),
  };
}

