import { exists, mapValues } from '../../runtime.ts';
export interface ListBuyerGiftSentItem {
  id: string;
  recipientName: string;
  recipientEmail: string;
  status: string;
  teaserSentAt?: string | null;
  revealedAt?: string | null;
  openedAt?: string | null;
  thanksMessage?: string | null;
  createdAt: string;
  url: string;
}

export function ListBuyerGiftSentItemFromJSON(json: any): ListBuyerGiftSentItem {
  return ListBuyerGiftSentItemFromJSONTyped(json, false);
}

export function ListBuyerGiftSentItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerGiftSentItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'recipientName': json['recipientName'],
    'recipientEmail': json['recipientEmail'],
    'status': json['status'],
    'teaserSentAt': !exists(json, 'teaserSentAt') ? undefined : json['teaserSentAt'],
    'revealedAt': !exists(json, 'revealedAt') ? undefined : json['revealedAt'],
    'openedAt': !exists(json, 'openedAt') ? undefined : json['openedAt'],
    'thanksMessage': !exists(json, 'thanksMessage') ? undefined : json['thanksMessage'],
    'createdAt': json['createdAt'],
    'url': json['url'],
  };
}

export function ListBuyerGiftSentItemToJSON(value?: ListBuyerGiftSentItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'recipientName': value.recipientName,
    'recipientEmail': value.recipientEmail,
    'status': value.status,
    'teaserSentAt': value.teaserSentAt,
    'revealedAt': value.revealedAt,
    'openedAt': value.openedAt,
    'thanksMessage': value.thanksMessage,
    'createdAt': value.createdAt,
    'url': value.url,
  };
}

