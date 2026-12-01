import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketShareBasketResponseMineMembers,
  GetVaultMarketShareBasketResponseMineMembersFromJSON,
  GetVaultMarketShareBasketResponseMineMembersFromJSONTyped,
  GetVaultMarketShareBasketResponseMineMembersToJSON,
} from './GetVaultMarketShareBasketResponseMineMembers.ts';

export interface GetVaultMarketShareBasketResponseMine {
  valueCents: number;
  members: Array<GetVaultMarketShareBasketResponseMineMembers>;
}

export function GetVaultMarketShareBasketResponseMineFromJSON(json: any): GetVaultMarketShareBasketResponseMine {
  return GetVaultMarketShareBasketResponseMineFromJSONTyped(json, false);
}

export function GetVaultMarketShareBasketResponseMineFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareBasketResponseMine {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'valueCents': json['valueCents'],
    'members': ((json['members'] as Array<any>).map(GetVaultMarketShareBasketResponseMineMembersFromJSON)),
  };
}

export function GetVaultMarketShareBasketResponseMineToJSON(value?: GetVaultMarketShareBasketResponseMine | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'valueCents': value.valueCents,
    'members': ((value.members as Array<any>).map(GetVaultMarketShareBasketResponseMineMembersToJSON)),
  };
}

