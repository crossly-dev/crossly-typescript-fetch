import { exists, mapValues } from '../../runtime.ts';
import {
  ListHubAgentChangesItemAgent,
  ListHubAgentChangesItemAgentFromJSON,
  ListHubAgentChangesItemAgentFromJSONTyped,
  ListHubAgentChangesItemAgentToJSON,
} from './ListHubAgentChangesItemAgent.ts';
import {
  ListHubAgentChangesItemDiff,
  ListHubAgentChangesItemDiffFromJSON,
  ListHubAgentChangesItemDiffFromJSONTyped,
  ListHubAgentChangesItemDiffToJSON,
} from './ListHubAgentChangesItemDiff.ts';

export interface ListHubAgentChangesItem {
  id: string;
  storefrontId?: string | null;
  tool: ListHubAgentChangesItemToolEnum;
  toolLabel: string;
  /**
   * What the agent says it does, one line ("20% off winter coats for the weekend").
   */
  summary: string;
  /**
   * Why, in the agent's words (optional).
   */
  reason?: string | null;
  /**
   * The /v1 call it runs when applied: `POST /api/v1/discount-codes`.
   */
  target: string;
  diff: Array<ListHubAgentChangesItemDiff>;
  agent: ListHubAgentChangesItemAgent;
  status: ListHubAgentChangesItemStatusEnum;
  decidedAt?: string | null;
  decidedVia?: string | null;
  note?: string | null;
  appliedAt?: string | null;
  error?: string | null;
  expiresAt: string;
  createdAt: string;
}

export enum ListHubAgentChangesItemToolEnum {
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
}/**
*/
export enum ListHubAgentChangesItemStatusEnum {
  Expired = 'expired',
  Pending = 'pending',
  Cancelled = 'cancelled',
  Failed = 'failed',
  Applied = 'applied',
  Rejected = 'rejected',
  Approved = 'approved'
}

export function ListHubAgentChangesItemFromJSON(json: any): ListHubAgentChangesItem {
  return ListHubAgentChangesItemFromJSONTyped(json, false);
}

export function ListHubAgentChangesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListHubAgentChangesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'tool': json['tool'],
    'toolLabel': json['toolLabel'],
    'summary': json['summary'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'target': json['target'],
    'diff': ((json['diff'] as Array<any>).map(ListHubAgentChangesItemDiffFromJSON)),
    'agent': ListHubAgentChangesItemAgentFromJSON(json['agent']),
    'status': json['status'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
    'decidedVia': !exists(json, 'decidedVia') ? undefined : json['decidedVia'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'appliedAt': !exists(json, 'appliedAt') ? undefined : json['appliedAt'],
    'error': !exists(json, 'error') ? undefined : json['error'],
    'expiresAt': json['expiresAt'],
    'createdAt': json['createdAt'],
  };
}

export function ListHubAgentChangesItemToJSON(value?: ListHubAgentChangesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'storefrontId': value.storefrontId,
    'tool': value.tool,
    'toolLabel': value.toolLabel,
    'summary': value.summary,
    'reason': value.reason,
    'target': value.target,
    'diff': ((value.diff as Array<any>).map(ListHubAgentChangesItemDiffToJSON)),
    'agent': ListHubAgentChangesItemAgentToJSON(value.agent),
    'status': value.status,
    'decidedAt': value.decidedAt,
    'decidedVia': value.decidedVia,
    'note': value.note,
    'appliedAt': value.appliedAt,
    'error': value.error,
    'expiresAt': value.expiresAt,
    'createdAt': value.createdAt,
  };
}

