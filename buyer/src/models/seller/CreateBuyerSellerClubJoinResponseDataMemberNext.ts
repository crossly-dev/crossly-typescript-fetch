import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerSellerClubJoinResponseDataMemberNext {
  name: string;
  minSpendCents: number;
}

export function CreateBuyerSellerClubJoinResponseDataMemberNextFromJSON(json: any): CreateBuyerSellerClubJoinResponseDataMemberNext {
  return CreateBuyerSellerClubJoinResponseDataMemberNextFromJSONTyped(json, false);
}

export function CreateBuyerSellerClubJoinResponseDataMemberNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerSellerClubJoinResponseDataMemberNext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'minSpendCents': json['minSpendCents'],
  };
}

export function CreateBuyerSellerClubJoinResponseDataMemberNextToJSON(value?: CreateBuyerSellerClubJoinResponseDataMemberNext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'minSpendCents': value.minSpendCents,
  };
}

