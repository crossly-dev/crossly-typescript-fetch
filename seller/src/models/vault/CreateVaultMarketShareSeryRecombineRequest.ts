import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketShareSeryRecombineRequestWithdraw,
  CreateVaultMarketShareSeryRecombineRequestWithdrawFromJSON,
  CreateVaultMarketShareSeryRecombineRequestWithdrawFromJSONTyped,
  CreateVaultMarketShareSeryRecombineRequestWithdrawToJSON,
} from './CreateVaultMarketShareSeryRecombineRequestWithdraw.ts';

export interface CreateVaultMarketShareSeryRecombineRequest {
  withdraw?: CreateVaultMarketShareSeryRecombineRequestWithdraw | null;
}

export function CreateVaultMarketShareSeryRecombineRequestFromJSON(json: any): CreateVaultMarketShareSeryRecombineRequest {
  return CreateVaultMarketShareSeryRecombineRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSeryRecombineRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryRecombineRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'withdraw': !exists(json, 'withdraw') ? undefined : CreateVaultMarketShareSeryRecombineRequestWithdrawFromJSON(json['withdraw']),
  };
}

export function CreateVaultMarketShareSeryRecombineRequestToJSON(value?: CreateVaultMarketShareSeryRecombineRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'withdraw': CreateVaultMarketShareSeryRecombineRequestWithdrawToJSON(value.withdraw),
  };
}

