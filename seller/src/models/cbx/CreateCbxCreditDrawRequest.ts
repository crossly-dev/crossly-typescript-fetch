import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxCreditDrawRequest {
  sellerUserId: string;
  cents: number;
  channel: CreateCbxCreditDrawRequestChannelEnum;
  externalId: string;
}

export enum CreateCbxCreditDrawRequestChannelEnum {
  SupplierOrder = 'supplier_order',
  WholesaleLot = 'wholesale_lot',
  BulkPurchase = 'bulk_purchase'
}

export function CreateCbxCreditDrawRequestFromJSON(json: any): CreateCbxCreditDrawRequest {
  return CreateCbxCreditDrawRequestFromJSONTyped(json, false);
}

export function CreateCbxCreditDrawRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditDrawRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sellerUserId': json['sellerUserId'],
    'cents': json['cents'],
    'channel': json['channel'],
    'externalId': json['externalId'],
  };
}

export function CreateCbxCreditDrawRequestToJSON(value?: CreateCbxCreditDrawRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sellerUserId': value.sellerUserId,
    'cents': value.cents,
    'channel': value.channel,
    'externalId': value.externalId,
  };
}

