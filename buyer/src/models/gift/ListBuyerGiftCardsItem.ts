import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerGiftCardsItem {
  id: string;
  amountCents: number;
  recipientEmail: string;
  recipientName?: string | null;
  message?: string | null;
  status: string;
  deliverAt: string;
  deliveredAt?: string | null;
  expiresAt: string;
  redeemed: boolean;
  createdAt: string;
  /**
   * Masked unless the purchaser sent it to their own address.
   */
  code: string;
}

export function ListBuyerGiftCardsItemFromJSON(json: any): ListBuyerGiftCardsItem {
  return ListBuyerGiftCardsItemFromJSONTyped(json, false);
}

export function ListBuyerGiftCardsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerGiftCardsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'amountCents': json['amountCents'],
    'recipientEmail': json['recipientEmail'],
    'recipientName': !exists(json, 'recipientName') ? undefined : json['recipientName'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'status': json['status'],
    'deliverAt': json['deliverAt'],
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : json['deliveredAt'],
    'expiresAt': json['expiresAt'],
    'redeemed': json['redeemed'],
    'createdAt': json['createdAt'],
    'code': json['code'],
  };
}

export function ListBuyerGiftCardsItemToJSON(value?: ListBuyerGiftCardsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'amountCents': value.amountCents,
    'recipientEmail': value.recipientEmail,
    'recipientName': value.recipientName,
    'message': value.message,
    'status': value.status,
    'deliverAt': value.deliverAt,
    'deliveredAt': value.deliveredAt,
    'expiresAt': value.expiresAt,
    'redeemed': value.redeemed,
    'createdAt': value.createdAt,
    'code': value.code,
  };
}

