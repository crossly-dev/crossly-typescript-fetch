import { exists, mapValues } from '../../runtime.ts';
export interface CreateWholesaleGroupResponseData {
  id: string;
  name: string;
  active: boolean;
  createdAt: Date;
  storefrontId?: string | null;
  sellerUserId: string;
  discountPercentBps: number;
}

export function CreateWholesaleGroupResponseDataFromJSON(json: any): CreateWholesaleGroupResponseData {
  return CreateWholesaleGroupResponseDataFromJSONTyped(json, false);
}

export function CreateWholesaleGroupResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWholesaleGroupResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'active': json['active'],
    'createdAt': (new Date(json['createdAt'])),
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'sellerUserId': json['sellerUserId'],
    'discountPercentBps': json['discountPercentBps'],
  };
}

export function CreateWholesaleGroupResponseDataToJSON(value?: CreateWholesaleGroupResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'active': value.active,
    'createdAt': (value.createdAt.toISOString()),
    'storefrontId': value.storefrontId,
    'sellerUserId': value.sellerUserId,
    'discountPercentBps': value.discountPercentBps,
  };
}

