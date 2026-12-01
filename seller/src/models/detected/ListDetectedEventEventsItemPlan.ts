import { exists, mapValues } from '../../runtime.ts';
export interface ListDetectedEventEventsItemPlan {
  action: ListDetectedEventEventsItemPlanActionEnum;
  target: string;
  targetLabel: string;
  verb?: ListDetectedEventEventsItemPlanVerbEnum;
  mode?: ListDetectedEventEventsItemPlanModeEnum;
  subRuleIndex?: number | null;
}

export enum ListDetectedEventEventsItemPlanActionEnum {
  Share = 'share',
  Relist = 'relist',
  Ignore = 'ignore',
  CancelOrder = 'cancel_order',
  Notify = 'notify',
  Ask = 'ask',
  RecordSale = 'record_sale',
  VoidSale = 'void_sale',
  RecordEvent = 'record_event',
  LinkToItem = 'link_to_item',
  UnlinkItem = 'unlink_item',
  ImportAsItem = 'import_as_item',
  CreateStub = 'create_stub',
  AttachHistoryOnly = 'attach_history_only',
  DecrementStock = 'decrement_stock',
  RestoreStock = 'restore_stock',
  SetStock = 'set_stock',
  OversellAlert = 'oversell_alert',
  SyncSiblingQty = 'sync_sibling_qty',
  DelistSiblings = 'delist_siblings',
  EndSiblings = 'end_siblings',
  RelistSiblings = 'relist_siblings',
  UpdateSiblings = 'update_siblings',
  EndThisListing = 'end_this_listing',
  ApplyRemoteChange = 'apply_remote_change',
  RevertRemoteChange = 'revert_remote_change',
  MarkEnded = 'mark_ended',
  RecordPlatformChange = 'record_platform_change',
  ApplyOrderEvent = 'apply_order_event',
  AcceptCancelRequest = 'accept_cancel_request',
  DeclineCancelRequest = 'decline_cancel_request',
  MarkShipped = 'mark_shipped',
  MarkDelivered = 'mark_delivered',
  RecordRefund = 'record_refund',
  RestockOnReturn = 'restock_on_return',
  TrackWithCrossly = 'track_with_crossly',
  AcceptOffer = 'accept_offer',
  DeclineOffer = 'decline_offer',
  CounterOffer = 'counter_offer',
  SendOfferToLikers = 'send_offer_to_likers',
  Reply = 'reply',
  AutoReplyVacation = 'auto_reply_vacation',
  LeaveFeedback = 'leave_feedback',
  AwaitConfirmation = 'await_confirmation',
  FireAutomation = 'fire_automation',
  OutboundWebhook = 'outbound_webhook',
  ConfirmJob = 'confirm_job',
  LogOnly = 'log_only'
}/**
*/
export enum ListDetectedEventEventsItemPlanVerbEnum {
  relist = 'relist',
  delist = 'delist',
  update = 'update',
  ask = 'ask',
  endOption = 'end',
  sync_qty = 'sync_qty',
  leave = 'leave'
}/**
*/
export enum ListDetectedEventEventsItemPlanModeEnum {
  Direct = 'direct',
  Ask = 'ask',
  Relay = 'relay',
  Skip = 'skip'
}

export function ListDetectedEventEventsItemPlanFromJSON(json: any): ListDetectedEventEventsItemPlan {
  return ListDetectedEventEventsItemPlanFromJSONTyped(json, false);
}

export function ListDetectedEventEventsItemPlanFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventEventsItemPlan {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'target': json['target'],
    'targetLabel': json['targetLabel'],
    'verb': !exists(json, 'verb') ? undefined : json['verb'],
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'subRuleIndex': !exists(json, 'subRuleIndex') ? undefined : json['subRuleIndex'],
  };
}

export function ListDetectedEventEventsItemPlanToJSON(value?: ListDetectedEventEventsItemPlan | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'target': value.target,
    'targetLabel': value.targetLabel,
    'verb': value.verb,
    'mode': value.mode,
    'subRuleIndex': value.subRuleIndex,
  };
}

