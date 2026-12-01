import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareSeryWatchRequest {
  kind: CreateVaultMarketShareSeryWatchRequestKindEnum;
  shares?: number | null;
}

export enum CreateVaultMarketShareSeryWatchRequestKindEnum {
  Notify = 'notify',
  Waitlist = 'waitlist'
}

export function CreateVaultMarketShareSeryWatchRequestFromJSON(json: any): CreateVaultMarketShareSeryWatchRequest {
  return CreateVaultMarketShareSeryWatchRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSeryWatchRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryWatchRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'shares': !exists(json, 'shares') ? undefined : json['shares'],
  };
}

export function CreateVaultMarketShareSeryWatchRequestToJSON(value?: CreateVaultMarketShareSeryWatchRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'shares': value.shares,
  };
}

