import { exists, mapValues } from '../../runtime.ts';
export interface CreateLiveStreamRequestFromVault {
  platformListingId: string;
  vaultItemId?: string | null;
}

export function CreateLiveStreamRequestFromVaultFromJSON(json: any): CreateLiveStreamRequestFromVault {
  return CreateLiveStreamRequestFromVaultFromJSONTyped(json, false);
}

export function CreateLiveStreamRequestFromVaultFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamRequestFromVault {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingId': json['platformListingId'],
    'vaultItemId': !exists(json, 'vaultItemId') ? undefined : json['vaultItemId'],
  };
}

export function CreateLiveStreamRequestFromVaultToJSON(value?: CreateLiveStreamRequestFromVault | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingId': value.platformListingId,
    'vaultItemId': value.vaultItemId,
  };
}

