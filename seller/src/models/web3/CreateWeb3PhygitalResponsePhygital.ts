import { exists, mapValues } from '../../runtime.ts';
import {
  CreateWeb3PhygitalResponsePhygitalItem,
  CreateWeb3PhygitalResponsePhygitalItemFromJSON,
  CreateWeb3PhygitalResponsePhygitalItemFromJSONTyped,
  CreateWeb3PhygitalResponsePhygitalItemToJSON,
} from './CreateWeb3PhygitalResponsePhygitalItem.ts';
import {
  CreateWeb3PhygitalResponsePhygitalRedemption,
  CreateWeb3PhygitalResponsePhygitalRedemptionFromJSON,
  CreateWeb3PhygitalResponsePhygitalRedemptionFromJSONTyped,
  CreateWeb3PhygitalResponsePhygitalRedemptionToJSON,
} from './CreateWeb3PhygitalResponsePhygitalRedemption.ts';

export interface CreateWeb3PhygitalResponsePhygital {
  id: string;
  chain: string;
  contract: string;
  tokenId: string;
  title: string;
  description?: string | null;
  status: CreateWeb3PhygitalResponsePhygitalStatusEnum;
  createdAt: string;
  item?: CreateWeb3PhygitalResponsePhygitalItem | null;
  redemption?: CreateWeb3PhygitalResponsePhygitalRedemption | null;
}

export enum CreateWeb3PhygitalResponsePhygitalStatusEnum {
  Active = 'active',
  Cancelled = 'cancelled',
  Redeemed = 'redeemed'
}

export function CreateWeb3PhygitalResponsePhygitalFromJSON(json: any): CreateWeb3PhygitalResponsePhygital {
  return CreateWeb3PhygitalResponsePhygitalFromJSONTyped(json, false);
}

export function CreateWeb3PhygitalResponsePhygitalFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalResponsePhygital {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'chain': json['chain'],
    'contract': json['contract'],
    'tokenId': json['tokenId'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'status': json['status'],
    'createdAt': json['createdAt'],
    'item': !exists(json, 'item') ? undefined : CreateWeb3PhygitalResponsePhygitalItemFromJSON(json['item']),
    'redemption': !exists(json, 'redemption') ? undefined : CreateWeb3PhygitalResponsePhygitalRedemptionFromJSON(json['redemption']),
  };
}

export function CreateWeb3PhygitalResponsePhygitalToJSON(value?: CreateWeb3PhygitalResponsePhygital | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'chain': value.chain,
    'contract': value.contract,
    'tokenId': value.tokenId,
    'title': value.title,
    'description': value.description,
    'status': value.status,
    'createdAt': value.createdAt,
    'item': CreateWeb3PhygitalResponsePhygitalItemToJSON(value.item),
    'redemption': CreateWeb3PhygitalResponsePhygitalRedemptionToJSON(value.redemption),
  };
}

