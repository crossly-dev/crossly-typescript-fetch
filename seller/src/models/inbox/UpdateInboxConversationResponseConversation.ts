import { exists, mapValues } from '../../runtime.ts';
export interface UpdateInboxConversationResponseConversation {
  id: string;
  createdAt: Date;
  userId: string;
  platform: string;
  accountSlot: number;
  status: string;
  source?: string | null;
  labels: Array<string>;
  inventoryItemId?: string | null;
  listingId?: string | null;
  platformListingId?: string | null;
  buyerUsername?: string | null;
  orderId?: string | null;
  platformConversationId: string;
  buyerPlatformId?: string | null;
  buyerAvatarUrl?: string | null;
  buyerAvatarSourceUrl?: string | null;
  subject?: string | null;
  isRead: boolean;
  isHidden: boolean;
  hasOffer: boolean;
  offerAmount?: string | null;
  offerStatus?: string | null;
  platformConversationUrl?: string | null;
  lastMessageAt?: Date | null;
  supersededAt?: Date | null;
  isStarred: boolean;
  assigneeUserId?: string | null;
  snoozedUntil?: Date | null;
  firstUnansweredAt?: Date | null;
}

export function UpdateInboxConversationResponseConversationFromJSON(json: any): UpdateInboxConversationResponseConversation {
  return UpdateInboxConversationResponseConversationFromJSONTyped(json, false);
}

export function UpdateInboxConversationResponseConversationFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateInboxConversationResponseConversation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'platform': json['platform'],
    'accountSlot': json['accountSlot'],
    'status': json['status'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'labels': json['labels'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'buyerUsername': !exists(json, 'buyerUsername') ? undefined : json['buyerUsername'],
    'orderId': !exists(json, 'orderId') ? undefined : json['orderId'],
    'platformConversationId': json['platformConversationId'],
    'buyerPlatformId': !exists(json, 'buyerPlatformId') ? undefined : json['buyerPlatformId'],
    'buyerAvatarUrl': !exists(json, 'buyerAvatarUrl') ? undefined : json['buyerAvatarUrl'],
    'buyerAvatarSourceUrl': !exists(json, 'buyerAvatarSourceUrl') ? undefined : json['buyerAvatarSourceUrl'],
    'subject': !exists(json, 'subject') ? undefined : json['subject'],
    'isRead': json['isRead'],
    'isHidden': json['isHidden'],
    'hasOffer': json['hasOffer'],
    'offerAmount': !exists(json, 'offerAmount') ? undefined : json['offerAmount'],
    'offerStatus': !exists(json, 'offerStatus') ? undefined : json['offerStatus'],
    'platformConversationUrl': !exists(json, 'platformConversationUrl') ? undefined : json['platformConversationUrl'],
    'lastMessageAt': !exists(json, 'lastMessageAt') ? undefined : (json['lastMessageAt'] === null ? null : new Date(json['lastMessageAt'])),
    'supersededAt': !exists(json, 'supersededAt') ? undefined : (json['supersededAt'] === null ? null : new Date(json['supersededAt'])),
    'isStarred': json['isStarred'],
    'assigneeUserId': !exists(json, 'assigneeUserId') ? undefined : json['assigneeUserId'],
    'snoozedUntil': !exists(json, 'snoozedUntil') ? undefined : (json['snoozedUntil'] === null ? null : new Date(json['snoozedUntil'])),
    'firstUnansweredAt': !exists(json, 'firstUnansweredAt') ? undefined : (json['firstUnansweredAt'] === null ? null : new Date(json['firstUnansweredAt'])),
  };
}

export function UpdateInboxConversationResponseConversationToJSON(value?: UpdateInboxConversationResponseConversation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'platform': value.platform,
    'accountSlot': value.accountSlot,
    'status': value.status,
    'source': value.source,
    'labels': value.labels,
    'inventoryItemId': value.inventoryItemId,
    'listingId': value.listingId,
    'platformListingId': value.platformListingId,
    'buyerUsername': value.buyerUsername,
    'orderId': value.orderId,
    'platformConversationId': value.platformConversationId,
    'buyerPlatformId': value.buyerPlatformId,
    'buyerAvatarUrl': value.buyerAvatarUrl,
    'buyerAvatarSourceUrl': value.buyerAvatarSourceUrl,
    'subject': value.subject,
    'isRead': value.isRead,
    'isHidden': value.isHidden,
    'hasOffer': value.hasOffer,
    'offerAmount': value.offerAmount,
    'offerStatus': value.offerStatus,
    'platformConversationUrl': value.platformConversationUrl,
    'lastMessageAt': value.lastMessageAt === undefined ? undefined : (value.lastMessageAt === null ? null : value.lastMessageAt.toISOString()),
    'supersededAt': value.supersededAt === undefined ? undefined : (value.supersededAt === null ? null : value.supersededAt.toISOString()),
    'isStarred': value.isStarred,
    'assigneeUserId': value.assigneeUserId,
    'snoozedUntil': value.snoozedUntil === undefined ? undefined : (value.snoozedUntil === null ? null : value.snoozedUntil.toISOString()),
    'firstUnansweredAt': value.firstUnansweredAt === undefined ? undefined : (value.firstUnansweredAt === null ? null : value.firstUnansweredAt.toISOString()),
  };
}

