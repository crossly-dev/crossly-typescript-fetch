import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketingCampaignSendsItem {
  id: string;
  email: string;
  name?: string | null;
  status: ListMarketingCampaignSendsItemStatusEnum;
  skipReason?: string | null;
  error?: string | null;
  sentAt?: string | null;
  openedAt?: string | null;
  clickedAt?: string | null;
  discountCode?: string | null;
  createdAt: string;
}

export enum ListMarketingCampaignSendsItemStatusEnum {
  Skipped = 'skipped',
  Sent = 'sent',
  Failed = 'failed',
  Queued = 'queued'
}

export function ListMarketingCampaignSendsItemFromJSON(json: any): ListMarketingCampaignSendsItem {
  return ListMarketingCampaignSendsItemFromJSONTyped(json, false);
}

export function ListMarketingCampaignSendsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingCampaignSendsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'email': json['email'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'status': json['status'],
    'skipReason': !exists(json, 'skipReason') ? undefined : json['skipReason'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'sentAt': !exists(json, 'sentAt') ? undefined : json['sentAt'],
    'openedAt': !exists(json, 'openedAt') ? undefined : json['openedAt'],
    'clickedAt': !exists(json, 'clickedAt') ? undefined : json['clickedAt'],
    'discountCode': !exists(json, 'discountCode') ? undefined : json['discountCode'],
    'createdAt': json['createdAt'],
  };
}

export function ListMarketingCampaignSendsItemToJSON(value?: ListMarketingCampaignSendsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'email': value.email,
    'name': value.name,
    'status': value.status,
    'skipReason': value.skipReason,
    'error': value.error,
    'sentAt': value.sentAt,
    'openedAt': value.openedAt,
    'clickedAt': value.clickedAt,
    'discountCode': value.discountCode,
    'createdAt': value.createdAt,
  };
}

