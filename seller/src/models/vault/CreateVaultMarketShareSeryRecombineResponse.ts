import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketShareSeryRecombineResponseWithdrawal,
  CreateVaultMarketShareSeryRecombineResponseWithdrawalFromJSON,
  CreateVaultMarketShareSeryRecombineResponseWithdrawalFromJSONTyped,
  CreateVaultMarketShareSeryRecombineResponseWithdrawalToJSON,
} from './CreateVaultMarketShareSeryRecombineResponseWithdrawal.ts';

export interface CreateVaultMarketShareSeryRecombineResponse {
  seriesId: string;
  vaultItemId: string;
  status: string;
  withdrawal?: CreateVaultMarketShareSeryRecombineResponseWithdrawal | null;
}

export function CreateVaultMarketShareSeryRecombineResponseFromJSON(json: any): CreateVaultMarketShareSeryRecombineResponse {
  return CreateVaultMarketShareSeryRecombineResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketShareSeryRecombineResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketShareSeryRecombineResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'seriesId': json['seriesId'],
    'vaultItemId': json['vaultItemId'],
    'status': json['status'],
    'withdrawal': !exists(json, 'withdrawal') ? undefined : CreateVaultMarketShareSeryRecombineResponseWithdrawalFromJSON(json['withdrawal']),
  };
}

export function CreateVaultMarketShareSeryRecombineResponseToJSON(value?: CreateVaultMarketShareSeryRecombineResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'seriesId': value.seriesId,
    'vaultItemId': value.vaultItemId,
    'status': value.status,
    'withdrawal': CreateVaultMarketShareSeryRecombineResponseWithdrawalToJSON(value.withdrawal),
  };
}

