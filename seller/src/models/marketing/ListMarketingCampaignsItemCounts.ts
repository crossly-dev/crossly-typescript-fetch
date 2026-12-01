import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketingCampaignsItemCounts {
  recipients: number;
  sent: number;
  failed: number;
  skipped: number;
  opened: number;
  clicked: number;
  unsubscribed: number;
}

export function ListMarketingCampaignsItemCountsFromJSON(json: any): ListMarketingCampaignsItemCounts {
  return ListMarketingCampaignsItemCountsFromJSONTyped(json, false);
}

export function ListMarketingCampaignsItemCountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingCampaignsItemCounts {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'recipients': json['recipients'],
    'sent': json['sent'],
    'failed': json['failed'],
    'skipped': json['skipped'],
    'opened': json['opened'],
    'clicked': json['clicked'],
    'unsubscribed': json['unsubscribed'],
  };
}

export function ListMarketingCampaignsItemCountsToJSON(value?: ListMarketingCampaignsItemCounts | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'recipients': value.recipients,
    'sent': value.sent,
    'failed': value.failed,
    'skipped': value.skipped,
    'opened': value.opened,
    'clicked': value.clicked,
    'unsubscribed': value.unsubscribed,
  };
}

