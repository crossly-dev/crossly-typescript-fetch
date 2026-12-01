import { exists, mapValues } from '../../runtime.ts';
/**
 * V24: send it as a gift — the recipient is emailed a teaser (no price) and it is revealed on delivery.
 */
export interface CreateBuyerCheckoutRequestGift {
  recipientName: string;
  recipientEmail: string;
  message?: string;
  teaserAt?: string;
  senderName?: string;
}

export function CreateBuyerCheckoutRequestGiftFromJSON(json: any): CreateBuyerCheckoutRequestGift {
  return CreateBuyerCheckoutRequestGiftFromJSONTyped(json, false);
}

export function CreateBuyerCheckoutRequestGiftFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCheckoutRequestGift {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'recipientName': json['recipientName'],
    'recipientEmail': json['recipientEmail'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'teaserAt': !exists(json, 'teaserAt') ? undefined : json['teaserAt'],
    'senderName': !exists(json, 'senderName') ? undefined : json['senderName'],
  };
}

export function CreateBuyerCheckoutRequestGiftToJSON(value?: CreateBuyerCheckoutRequestGift | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'recipientName': value.recipientName,
    'recipientEmail': value.recipientEmail,
    'message': value.message,
    'teaserAt': value.teaserAt,
    'senderName': value.senderName,
  };
}

