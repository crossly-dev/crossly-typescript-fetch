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
import {
  GetWeb3Phygital2ResponseLinkedShipTo,
  GetWeb3Phygital2ResponseLinkedShipToFromJSON,
  GetWeb3Phygital2ResponseLinkedShipToFromJSONTyped,
  GetWeb3Phygital2ResponseLinkedShipToToJSON,
} from './GetWeb3Phygital2ResponseLinkedShipTo.ts';

export interface GetWeb3Phygital2ResponseLinked {
  id: string;
  chain: string;
  contract: string;
  tokenId: string;
  title: string;
  description?: string | null;
  status: GetWeb3Phygital2ResponseLinkedStatusEnum;
  createdAt: string;
  item?: CreateWeb3PhygitalResponsePhygitalItem | null;
  redemption?: CreateWeb3PhygitalResponsePhygitalRedemption | null;
  shipTo?: GetWeb3Phygital2ResponseLinkedShipTo | null;
}

export enum GetWeb3Phygital2ResponseLinkedStatusEnum {
  Active = 'active',
  Cancelled = 'cancelled',
  Redeemed = 'redeemed'
}

export function GetWeb3Phygital2ResponseLinkedFromJSON(json: any): GetWeb3Phygital2ResponseLinked {
  return GetWeb3Phygital2ResponseLinkedFromJSONTyped(json, false);
}

export function GetWeb3Phygital2ResponseLinkedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3Phygital2ResponseLinked {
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
    'shipTo': !exists(json, 'shipTo') ? undefined : GetWeb3Phygital2ResponseLinkedShipToFromJSON(json['shipTo']),
  };
}

export function GetWeb3Phygital2ResponseLinkedToJSON(value?: GetWeb3Phygital2ResponseLinked | null): any {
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
    'shipTo': GetWeb3Phygital2ResponseLinkedShipToToJSON(value.shipTo),
  };
}

