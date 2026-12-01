import { exists, mapValues } from '../../runtime.ts';
export interface CreateSandboxSimulateListingSoldOutRequest {
  listingId: string;
  platform: string;
}

export function CreateSandboxSimulateListingSoldOutRequestFromJSON(json: any): CreateSandboxSimulateListingSoldOutRequest {
  return CreateSandboxSimulateListingSoldOutRequestFromJSONTyped(json, false);
}

export function CreateSandboxSimulateListingSoldOutRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSandboxSimulateListingSoldOutRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'listingId': json['listingId'],
    'platform': json['platform'],
  };
}

export function CreateSandboxSimulateListingSoldOutRequestToJSON(value?: CreateSandboxSimulateListingSoldOutRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'listingId': value.listingId,
    'platform': value.platform,
  };
}

