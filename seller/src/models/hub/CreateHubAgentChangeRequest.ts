import { exists, mapValues } from '../../runtime.ts';
export interface CreateHubAgentChangeRequest {
  tool: CreateHubAgentChangeRequestToolEnum;
  summary: string;
  /**
   * Path parameters the tool needs (id, templateId, saleEventId).
   */
  params?: { [key: string]: any; };
  /**
   * The body of the change: the same fields the tool's direct /v1 route takes.
   */
  fields?: { [key: string]: any; };
  reason?: string;
}

export enum CreateHubAgentChangeRequestToolEnum {
  DiscountCodeCreate = 'discount_code_create',
  DiscountCodeUpdate = 'discount_code_update',
  DiscountCodeArchive = 'discount_code_archive',
  PromoRuleCreate = 'promo_rule_create',
  SaleCreate = 'sale_create',
  SaleEnd = 'sale_end',
  DropCreate = 'drop_create',
  DropSchedule = 'drop_schedule',
  LiveShowCreate = 'live_show_create',
  CampaignSend = 'campaign_send',
  GiftCardIssue = 'gift_card_issue',
  ReviewReply = 'review_reply',
  BrandKitUpdate = 'brand_kit_update',
  WholesaleLotCreate = 'wholesale_lot_create',
  CampaignsCreate = 'campaigns_create',
  CampaignsSend = 'campaigns_send'
}

export function CreateHubAgentChangeRequestFromJSON(json: any): CreateHubAgentChangeRequest {
  return CreateHubAgentChangeRequestFromJSONTyped(json, false);
}

export function CreateHubAgentChangeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateHubAgentChangeRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tool': json['tool'],
    'summary': json['summary'],
    'params': !exists(json, 'params') ? undefined : json['params'],
    'fields': !exists(json, 'fields') ? undefined : json['fields'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function CreateHubAgentChangeRequestToJSON(value?: CreateHubAgentChangeRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tool': value.tool,
    'summary': value.summary,
    'params': value.params,
    'fields': value.fields,
    'reason': value.reason,
  };
}

