import { exists, mapValues } from '../../runtime.ts';
export interface ListLookbookCampaignRecipientsItem {
  id: string;
  name?: string | null;
  createdAt: Date;
  status: string;
  error?: string | null;
  sentAt?: Date | null;
  attempts: number;
  emailLower: string;
  handleLower?: string | null;
  campaignId: string;
  skipReason?: string | null;
  providerMessageId?: string | null;
  firstOpenedAt?: Date | null;
  openCount: number;
  firstClickedAt?: Date | null;
  clickCount: number;
  bouncedAt?: Date | null;
  complainedAt?: Date | null;
  unsubscribedAt?: Date | null;
}

export function ListLookbookCampaignRecipientsItemFromJSON(json: any): ListLookbookCampaignRecipientsItem {
  return ListLookbookCampaignRecipientsItemFromJSONTyped(json, false);
}

export function ListLookbookCampaignRecipientsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLookbookCampaignRecipientsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'status': json['status'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'sentAt': !exists(json, 'sentAt') ? undefined : (json['sentAt'] === null ? null : new Date(json['sentAt'])),
    'attempts': json['attempts'],
    'emailLower': json['emailLower'],
    'handleLower': !exists(json, 'handleLower') ? undefined : json['handleLower'],
    'campaignId': json['campaignId'],
    'skipReason': !exists(json, 'skipReason') ? undefined : json['skipReason'],
    'providerMessageId': !exists(json, 'providerMessageId') ? undefined : json['providerMessageId'],
    'firstOpenedAt': !exists(json, 'firstOpenedAt') ? undefined : (json['firstOpenedAt'] === null ? null : new Date(json['firstOpenedAt'])),
    'openCount': json['openCount'],
    'firstClickedAt': !exists(json, 'firstClickedAt') ? undefined : (json['firstClickedAt'] === null ? null : new Date(json['firstClickedAt'])),
    'clickCount': json['clickCount'],
    'bouncedAt': !exists(json, 'bouncedAt') ? undefined : (json['bouncedAt'] === null ? null : new Date(json['bouncedAt'])),
    'complainedAt': !exists(json, 'complainedAt') ? undefined : (json['complainedAt'] === null ? null : new Date(json['complainedAt'])),
    'unsubscribedAt': !exists(json, 'unsubscribedAt') ? undefined : (json['unsubscribedAt'] === null ? null : new Date(json['unsubscribedAt'])),
  };
}

export function ListLookbookCampaignRecipientsItemToJSON(value?: ListLookbookCampaignRecipientsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'status': value.status,
    'error': value.error,
    'sentAt': value.sentAt === undefined ? undefined : (value.sentAt === null ? null : value.sentAt.toISOString()),
    'attempts': value.attempts,
    'emailLower': value.emailLower,
    'handleLower': value.handleLower,
    'campaignId': value.campaignId,
    'skipReason': value.skipReason,
    'providerMessageId': value.providerMessageId,
    'firstOpenedAt': value.firstOpenedAt === undefined ? undefined : (value.firstOpenedAt === null ? null : value.firstOpenedAt.toISOString()),
    'openCount': value.openCount,
    'firstClickedAt': value.firstClickedAt === undefined ? undefined : (value.firstClickedAt === null ? null : value.firstClickedAt.toISOString()),
    'clickCount': value.clickCount,
    'bouncedAt': value.bouncedAt === undefined ? undefined : (value.bouncedAt === null ? null : value.bouncedAt.toISOString()),
    'complainedAt': value.complainedAt === undefined ? undefined : (value.complainedAt === null ? null : value.complainedAt.toISOString()),
    'unsubscribedAt': value.unsubscribedAt === undefined ? undefined : (value.unsubscribedAt === null ? null : value.unsubscribedAt.toISOString()),
  };
}

