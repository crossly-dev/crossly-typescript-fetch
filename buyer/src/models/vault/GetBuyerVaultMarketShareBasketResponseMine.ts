import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketShareBasketResponseMineMembers,
  GetBuyerVaultMarketShareBasketResponseMineMembersFromJSON,
  GetBuyerVaultMarketShareBasketResponseMineMembersFromJSONTyped,
  GetBuyerVaultMarketShareBasketResponseMineMembersToJSON,
} from './GetBuyerVaultMarketShareBasketResponseMineMembers.ts';

export interface GetBuyerVaultMarketShareBasketResponseMine {
  valueCents: number;
  members: Array<GetBuyerVaultMarketShareBasketResponseMineMembers>;
}

export function GetBuyerVaultMarketShareBasketResponseMineFromJSON(json: any): GetBuyerVaultMarketShareBasketResponseMine {
  return GetBuyerVaultMarketShareBasketResponseMineFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareBasketResponseMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareBasketResponseMine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'valueCents': json['valueCents'],
    'members': ((json['members'] as Array<any>).map(GetBuyerVaultMarketShareBasketResponseMineMembersFromJSON)),
  };
}

export function GetBuyerVaultMarketShareBasketResponseMineToJSON(value?: GetBuyerVaultMarketShareBasketResponseMine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'valueCents': value.valueCents,
    'members': ((value.members as Array<any>).map(GetBuyerVaultMarketShareBasketResponseMineMembersToJSON)),
  };
}

