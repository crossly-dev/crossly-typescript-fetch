import { exists, mapValues } from '../../runtime.ts';
export interface GetAnalyticOfferResponseDataBySource {
  /**
   * `source`, or `workflow:<id>` / `rule:<id>` for one workflow or rule.
   */
  key: string;
  source: GetAnalyticOfferResponseDataBySourceSourceEnum;
  workflowId?: string | null;
  /**
   * The workflow's name when it still exists; else null (the UI says "A deleted workflow").
   */
  label?: string | null;
  sent: number;
  received: number;
  accepted: number;
  declined: number;
  countered: number;
  expired: number;
  open: number;
  /**
   * accepted + declined + countered + expired.
   */
  decided: number;
  converted: number;
  acceptRate?: number | null;
  convertRate?: number | null;
  avgPctOfAsk?: number | null;
  grossCents: number;
  netProfitCents: number;
  discountGivenCents: number;
}

export enum GetAnalyticOfferResponseDataBySourceSourceEnum {
  Expired = 'expired',
  Rule = 'rule',
  Manual = 'manual',
  Open = 'open',
  Marketplace = 'marketplace',
  Workflow = 'workflow',
  DetectedEvent = 'detected_event'
}

export function GetAnalyticOfferResponseDataBySourceFromJSON(json: any): GetAnalyticOfferResponseDataBySource {
  return GetAnalyticOfferResponseDataBySourceFromJSONTyped(json, false);
}

export function GetAnalyticOfferResponseDataBySourceFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOfferResponseDataBySource {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'source': json['source'],
    'workflowId': !exists(json, 'workflowId') ? undefined : json['workflowId'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'sent': json['sent'],
    'received': json['received'],
    'accepted': json['accepted'],
    'declined': json['declined'],
    'countered': json['countered'],
    'expired': json['expired'],
    'open': json['open'],
    'decided': json['decided'],
    'converted': json['converted'],
    'acceptRate': !exists(json, 'acceptRate') ? undefined : json['acceptRate'],
    'convertRate': !exists(json, 'convertRate') ? undefined : json['convertRate'],
    'avgPctOfAsk': !exists(json, 'avgPctOfAsk') ? undefined : json['avgPctOfAsk'],
    'grossCents': json['grossCents'],
    'netProfitCents': json['netProfitCents'],
    'discountGivenCents': json['discountGivenCents'],
  };
}

export function GetAnalyticOfferResponseDataBySourceToJSON(value?: GetAnalyticOfferResponseDataBySource | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'source': value.source,
    'workflowId': value.workflowId,
    'label': value.label,
    'sent': value.sent,
    'received': value.received,
    'accepted': value.accepted,
    'declined': value.declined,
    'countered': value.countered,
    'expired': value.expired,
    'open': value.open,
    'decided': value.decided,
    'converted': value.converted,
    'acceptRate': value.acceptRate,
    'convertRate': value.convertRate,
    'avgPctOfAsk': value.avgPctOfAsk,
    'grossCents': value.grossCents,
    'netProfitCents': value.netProfitCents,
    'discountGivenCents': value.discountGivenCents,
  };
}

