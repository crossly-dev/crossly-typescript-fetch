export enum CreateDetectedEventRuleReorderResponseDataFilterKindsItem {
  Sale = 'sale',
  Refunded = 'refunded',
  MultiItemSale = 'multi_item_sale',
  CancelRequested = 'cancel_requested',
  OrderCancelled = 'order_cancelled',
  ReturnOpened = 'return_opened',
  ReturnClosed = 'return_closed',
  DisputeOpened = 'dispute_opened',
  DisputeClosed = 'dispute_closed',
  LabelReady = 'label_ready',
  TrackingAdded = 'tracking_added',
  Shipped = 'shipped',
  Delivered = 'delivered',
  PayoutSent = 'payout_sent',
  ListingCreated = 'listing_created',
  ListingChanged = 'listing_changed',
  ListingEnded = 'listing_ended',
  ListingRemovedByPlatform = 'listing_removed_by_platform',
  ListingFlagged = 'listing_flagged',
  Relisted = 'relisted',
  PlatformPriceDrop = 'platform_price_drop',
  ListingLikeAdded = 'listing_like_added',
  WatcherAdded = 'watcher_added',
  OfferReceived = 'offer_received',
  OfferUpdated = 'offer_updated',
  MessageReceived = 'message_received',
  BuyerQuestion = 'buyer_question',
  BundleRequest = 'bundle_request',
  FeedbackReceived = 'feedback_received',
  ReviewLeft = 'review_left',
  AccountNotice = 'account_notice',
  ConnectionLost = 'connection_lost',
  ConnectionRestored = 'connection_restored',
  PlatformPolicyChange = 'platform_policy_change',
  Contradiction = 'contradiction'
}

export function CreateDetectedEventRuleReorderResponseDataFilterKindsItemFromJSON(json: any): CreateDetectedEventRuleReorderResponseDataFilterKindsItem {
  return CreateDetectedEventRuleReorderResponseDataFilterKindsItemFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleReorderResponseDataFilterKindsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleReorderResponseDataFilterKindsItem {
  return json as CreateDetectedEventRuleReorderResponseDataFilterKindsItem;
}

export function CreateDetectedEventRuleReorderResponseDataFilterKindsItemToJSON(value?: CreateDetectedEventRuleReorderResponseDataFilterKindsItem | null): any {
  return value as any;
}

