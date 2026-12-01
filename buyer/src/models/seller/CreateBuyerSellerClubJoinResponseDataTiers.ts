import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerSellerClubJoinResponseDataTiers {
  name: string;
  minSpendCents: number;
  discountBps: number;
  perks?: string | null;
}

export function CreateBuyerSellerClubJoinResponseDataTiersFromJSON(json: any): CreateBuyerSellerClubJoinResponseDataTiers {
  return CreateBuyerSellerClubJoinResponseDataTiersFromJSONTyped(json, false);
}

export function CreateBuyerSellerClubJoinResponseDataTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerSellerClubJoinResponseDataTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'minSpendCents': json['minSpendCents'],
    'discountBps': json['discountBps'],
    'perks': !exists(json, 'perks') ? undefined : json['perks'],
  };
}

export function CreateBuyerSellerClubJoinResponseDataTiersToJSON(value?: CreateBuyerSellerClubJoinResponseDataTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'minSpendCents': value.minSpendCents,
    'discountBps': value.discountBps,
    'perks': value.perks,
  };
}

