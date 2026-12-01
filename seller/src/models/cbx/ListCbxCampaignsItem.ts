import { exists, mapValues } from '../../runtime.ts';
export interface ListCbxCampaignsItem {
  campaignId: string;
  name: string;
  status: string;
  budgetBaseUnits: string;
  windowStart: Date;
  windowEnd: Date;
  previewRecipientCount?: number | null;
  executedAt?: Date | null;
}

export function ListCbxCampaignsItemFromJSON(json: any): ListCbxCampaignsItem {
  return ListCbxCampaignsItemFromJSONTyped(json, false);
}

export function ListCbxCampaignsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCbxCampaignsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'campaignId': json['campaignId'],
    'name': json['name'],
    'status': json['status'],
    'budgetBaseUnits': json['budgetBaseUnits'],
    'windowStart': (new Date(json['windowStart'])),
    'windowEnd': (new Date(json['windowEnd'])),
    'previewRecipientCount': !exists(json, 'previewRecipientCount') ? undefined : json['previewRecipientCount'],
    'executedAt': !exists(json, 'executedAt') ? undefined : (json['executedAt'] === null ? null : new Date(json['executedAt'])),
  };
}

export function ListCbxCampaignsItemToJSON(value?: ListCbxCampaignsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'campaignId': value.campaignId,
    'name': value.name,
    'status': value.status,
    'budgetBaseUnits': value.budgetBaseUnits,
    'windowStart': (value.windowStart.toISOString()),
    'windowEnd': (value.windowEnd.toISOString()),
    'previewRecipientCount': value.previewRecipientCount,
    'executedAt': value.executedAt === undefined ? undefined : (value.executedAt === null ? null : value.executedAt.toISOString()),
  };
}

