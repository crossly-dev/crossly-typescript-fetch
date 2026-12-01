import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistory {
  id: string;
  kind: CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistoryKindEnum;
  cents: number;
  createdAt: string;
}

export enum CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistoryKindEnum {
  Purchase = 'purchase',
  PayoutShare = 'payout_share'
}

export function CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistoryFromJSON(json: any): CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistory {
  return CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistoryFromJSONTyped(json, false);
}

export function CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'cents': json['cents'],
    'createdAt': json['createdAt'],
  };
}

export function CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistoryToJSON(value?: CreateVaultMarketAutoBuyPauseResponseOneOf1AutoBuyHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'kind': value.kind,
    'cents': value.cents,
    'createdAt': value.createdAt,
  };
}

