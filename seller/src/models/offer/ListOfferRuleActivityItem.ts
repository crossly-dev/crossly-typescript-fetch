import { exists, mapValues } from '../../runtime.ts';
export interface ListOfferRuleActivityItem {
  runId: string;
  ruleSetId: string;
  platform: string;
  listingId?: string | null;
  title?: string | null;
  outcome: ListOfferRuleActivityItemOutcomeEnum;
  /**
   * The step that decided it (a node name: "Not New with tags", "Offer band 2"…).
   */
  step?: string | null;
  /**
   * A plain sentence; null when the offer went out.
   */
  reason?: string | null;
  /**
   * The deepest discount that went out, when one did.
   */
  discountPercent?: number | null;
  /**
   * Offers sent by this run (the first offer plus follow-ups).
   */
  offersSent: number;
  at: string;
}

export enum ListOfferRuleActivityItemOutcomeEnum {
  Skipped = 'skipped',
  Sent = 'sent',
  Failed = 'failed',
  Waiting = 'waiting'
}

export function ListOfferRuleActivityItemFromJSON(json: any): ListOfferRuleActivityItem {
  return ListOfferRuleActivityItemFromJSONTyped(json, false);
}

export function ListOfferRuleActivityItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOfferRuleActivityItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'runId': json['runId'],
    'ruleSetId': json['ruleSetId'],
    'platform': json['platform'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'outcome': json['outcome'],
    'step': !exists(json, 'step') ? undefined : json['step'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'discountPercent': !exists(json, 'discountPercent') ? undefined : json['discountPercent'],
    'offersSent': json['offersSent'],
    'at': json['at'],
  };
}

export function ListOfferRuleActivityItemToJSON(value?: ListOfferRuleActivityItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'runId': value.runId,
    'ruleSetId': value.ruleSetId,
    'platform': value.platform,
    'listingId': value.listingId,
    'title': value.title,
    'outcome': value.outcome,
    'step': value.step,
    'reason': value.reason,
    'discountPercent': value.discountPercent,
    'offersSent': value.offersSent,
    'at': value.at,
  };
}

