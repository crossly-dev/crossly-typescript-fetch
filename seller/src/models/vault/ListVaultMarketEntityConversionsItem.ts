import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketEntityConversionsItem {
  rewardInstructionId: string;
  status: string;
  cents: number;
  account: string;
  createdAt: string;
}

export function ListVaultMarketEntityConversionsItemFromJSON(json: any): ListVaultMarketEntityConversionsItem {
  return ListVaultMarketEntityConversionsItemFromJSONTyped(json, false);
}

export function ListVaultMarketEntityConversionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketEntityConversionsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rewardInstructionId': json['rewardInstructionId'],
    'status': json['status'],
    'cents': json['cents'],
    'account': json['account'],
    'createdAt': json['createdAt'],
  };
}

export function ListVaultMarketEntityConversionsItemToJSON(value?: ListVaultMarketEntityConversionsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rewardInstructionId': value.rewardInstructionId,
    'status': value.status,
    'cents': value.cents,
    'account': value.account,
    'createdAt': value.createdAt,
  };
}

