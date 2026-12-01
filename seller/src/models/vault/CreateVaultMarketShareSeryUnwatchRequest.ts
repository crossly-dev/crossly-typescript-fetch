import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketShareSeryUnwatchRequest {
  kind: CreateVaultMarketShareSeryUnwatchRequestKindEnum;
}

export enum CreateVaultMarketShareSeryUnwatchRequestKindEnum {
  Notify = 'notify',
  Waitlist = 'waitlist'
}

export function CreateVaultMarketShareSeryUnwatchRequestFromJSON(json: any): CreateVaultMarketShareSeryUnwatchRequest {
  return CreateVaultMarketShareSeryUnwatchRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSeryUnwatchRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryUnwatchRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
  };
}

export function CreateVaultMarketShareSeryUnwatchRequestToJSON(value?: CreateVaultMarketShareSeryUnwatchRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
  };
}

