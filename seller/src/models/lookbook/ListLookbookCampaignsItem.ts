import { exists, mapValues } from '../../runtime.ts';
export interface ListLookbookCampaignsItem {
  id: string;
  createdAt: Date;
  status: string;
  sellerUserId: string;
  error?: string | null;
  subject: string;
  startedAt?: Date | null;
  finishedAt?: Date | null;
  skippedCount: number;
  scheduledAt: Date;
  designVersion: number;
  collectionId: string;
  idempotencyKey?: string | null;
  credentialId?: string | null;
  preheader?: string | null;
  intro?: string | null;
  footerAddress: string;
  recipientsTotal: number;
  sentCount: number;
  failedCount: number;
  openedCount: number;
  clickedCount: number;
  bouncedCount: number;
  unsubscribedCount: number;
  createdVia: string;
}

export function ListLookbookCampaignsItemFromJSON(json: any): ListLookbookCampaignsItem {
  return ListLookbookCampaignsItemFromJSONTyped(json, false);
}

export function ListLookbookCampaignsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLookbookCampaignsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'status': json['status'],
    'sellerUserId': json['sellerUserId'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'subject': json['subject'],
    'startedAt': !exists(json, 'startedAt') ? undefined : (json['startedAt'] === null ? null : new Date(json['startedAt'])),
    'finishedAt': !exists(json, 'finishedAt') ? undefined : (json['finishedAt'] === null ? null : new Date(json['finishedAt'])),
    'skippedCount': json['skippedCount'],
    'scheduledAt': (new Date(json['scheduledAt'])),
    'designVersion': json['designVersion'],
    'collectionId': json['collectionId'],
    'idempotencyKey': !exists(json, 'idempotencyKey') ? undefined : json['idempotencyKey'],
    'credentialId': !exists(json, 'credentialId') ? undefined : json['credentialId'],
    'preheader': !exists(json, 'preheader') ? undefined : json['preheader'],
    'intro': !exists(json, 'intro') ? undefined : json['intro'],
    'footerAddress': json['footerAddress'],
    'recipientsTotal': json['recipientsTotal'],
    'sentCount': json['sentCount'],
    'failedCount': json['failedCount'],
    'openedCount': json['openedCount'],
    'clickedCount': json['clickedCount'],
    'bouncedCount': json['bouncedCount'],
    'unsubscribedCount': json['unsubscribedCount'],
    'createdVia': json['createdVia'],
  };
}

export function ListLookbookCampaignsItemToJSON(value?: ListLookbookCampaignsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'status': value.status,
    'sellerUserId': value.sellerUserId,
    'error': value.error,
    'subject': value.subject,
    'startedAt': value.startedAt === undefined ? undefined : (value.startedAt === null ? null : value.startedAt.toISOString()),
    'finishedAt': value.finishedAt === undefined ? undefined : (value.finishedAt === null ? null : value.finishedAt.toISOString()),
    'skippedCount': value.skippedCount,
    'scheduledAt': (value.scheduledAt.toISOString()),
    'designVersion': value.designVersion,
    'collectionId': value.collectionId,
    'idempotencyKey': value.idempotencyKey,
    'credentialId': value.credentialId,
    'preheader': value.preheader,
    'intro': value.intro,
    'footerAddress': value.footerAddress,
    'recipientsTotal': value.recipientsTotal,
    'sentCount': value.sentCount,
    'failedCount': value.failedCount,
    'openedCount': value.openedCount,
    'clickedCount': value.clickedCount,
    'bouncedCount': value.bouncedCount,
    'unsubscribedCount': value.unsubscribedCount,
    'createdVia': value.createdVia,
  };
}

