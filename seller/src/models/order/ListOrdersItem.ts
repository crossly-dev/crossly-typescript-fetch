import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderResponseAppShare,
  GetOrderResponseAppShareFromJSON,
  GetOrderResponseAppShareFromJSONTyped,
  GetOrderResponseAppShareToJSON,
} from './GetOrderResponseAppShare.ts';
import {
  GetOrderResponseBuyerAddress,
  GetOrderResponseBuyerAddressFromJSON,
  GetOrderResponseBuyerAddressFromJSONTyped,
  GetOrderResponseBuyerAddressToJSON,
} from './GetOrderResponseBuyerAddress.ts';
import {
  GetOrderResponseBuyerCompany,
  GetOrderResponseBuyerCompanyFromJSON,
  GetOrderResponseBuyerCompanyFromJSONTyped,
  GetOrderResponseBuyerCompanyToJSON,
} from './GetOrderResponseBuyerCompany.ts';
import {
  GetOrderResponseLineItems,
  GetOrderResponseLineItemsFromJSON,
  GetOrderResponseLineItemsFromJSONTyped,
  GetOrderResponseLineItemsToJSON,
} from './GetOrderResponseLineItems.ts';
import {
  GetOrderResponseTrackingHistory,
  GetOrderResponseTrackingHistoryFromJSON,
  GetOrderResponseTrackingHistoryFromJSONTyped,
  GetOrderResponseTrackingHistoryToJSON,
} from './GetOrderResponseTrackingHistory.ts';
import {
  GetOrderResponseTrade,
  GetOrderResponseTradeFromJSON,
  GetOrderResponseTradeFromJSONTyped,
  GetOrderResponseTradeToJSON,
} from './GetOrderResponseTrade.ts';

export interface ListOrdersItem {
  appShare?: GetOrderResponseAppShare | null;
  trade?: GetOrderResponseTrade | null;
  buyerCompany?: GetOrderResponseBuyerCompany | null;
  buyerAddress?: GetOrderResponseBuyerAddress | null;
  /**
   * DOLLARS (numbers, as order.created sends them). null = not known (no sale row, or details pending).
   */
  salePrice?: number | null;
  platformFee?: number | null;
  taxCollected?: number | null;
  shippingCharged?: number | null;
  /**
   * 'exact' (the marketplace's charged fee) | 'estimated'.
   */
  feeSource?: string | null;
  detailsPending: boolean;
  /**
   * The listing's SKU (order.created `sku`).
   */
  sku?: string | null;
  /**
   * Units purchased in this order (default 1). Drives how many units the
   * Available→Reserved→Sold state machine moves. See migration 0139.
   * Units on the order (order.created `quantity`).
   */
  quantity: number;
  lineItems?: Array<GetOrderResponseLineItems> | null;
  id: string;
  userId: string;
  inventoryItemId?: string | null;
  listingId?: string | null;
  platformListingId?: string | null;
  platform: string;
  platformOrderId?: string | null;
  /**
   * 1570: a Crossly sale's readable checkout number (services/order-numbers); null elsewhere. platformOrderId = pi id.
   */
  orderNumber?: string | null;
  /**
   * 1066 (order relay): the developer app that reported this order through an
   * inbound item.sold (FK oauth_apps.id ON DELETE SET NULL in SQL). Null for
   * every order Crossly detected itself. Read by action authority.
   */
  reportedByAppId?: string | null;
  /**
   * Crossly orders only: the seller's storefront this sale came from.
   * Null for every non-crossly platform. See db/schema/storefronts.ts.
   */
  storefrontId?: string | null;
  buyerUsername?: string | null;
  /**
   * C8 (0448): the carrier location the parcel is held at — services/pickup-points.ts.
   */
  pickupPoint?: { [key: string]: any; } | null;
  /**
   * D4 (0448): set when this seller ships to the consolidation hub, not the buyer — services/hub/.
   */
  consolidationId?: string | null;
  /**
   * X4 (0479): import duties + taxes + fees the buyer paid at checkout for this parcel (services/landed-cost/); the label ships DDP.
   */
  dutiesCents: number;
  /**
   * X4: refunded because the order never shipped.
   */
  dutiesRefundedAt?: Date | null;
  status: string;
  /**
   * Where the sale happened, as distinct from which platform it was on.
   * 
   * Shopify POS orders arrive through the same Orders API as web orders,
   * so before this they were detected as ordinary online sales and landed
   * in `needs_fulfillment` — queued for a shipment that will never happen,
   * because the customer already walked out with the item.
   * 
   * 'online' for everything else, which is what every pre-existing row is.
   */
  salesChannel: string;
  /**
   * POS location that rang it up. Null for online sales.
   */
  channelLocationId?: string | null;
  /**
   * 1121 — which BUSINESS channel sold it: retail | wholesale | auction | live | world | pos
   * (@crosslister/shared/wholesale ORDER_CHANNELS). Orthogonal to `salesChannel` (online vs in person):
   * a wholesale order is usually online. Written at sale record time (sale/detect/order-write.ts).
   */
  channel: string;
  /**
   * 1121 — the on-account invoice this order was placed on (crossly_invoices.id).
   */
  invoiceId?: string | null;
  /**
   * 1121 — the buyer company (W7 crossly_buyer_companies; no FK until that table exists).
   */
  buyerCompanyId?: string | null;
  packagePresetId?: string | null;
  carrier?: string | null;
  service?: string | null;
  trackingNumber?: string | null;
  easypostShipmentId?: string | null;
  easypostTrackerId?: string | null;
  easypostRateId?: string | null;
  shippingLabelUrl?: string | null;
  labelPurchasedAt?: Date | null;
  shippedAt?: Date | null;
  estimatedDelivery?: string | null;
  deliveredAt?: Date | null;
  carrierStatus?: string | null;
  carrierStatusDetail?: string | null;
  /**
   * Every carrier scan, newest first (migration 0243).
   * 
   * The two columns above are the CURRENT state, overwritten on each
   * refresh. For a dispute that proves nothing: "delivered" with no date,
   * no location and no chain of scans is a claim, not evidence. Shippo
   * returns the full history on every track call; it used to be discarded.
   */
  trackingHistory?: Array<GetOrderResponseTrackingHistory> | null;
  /**
   * Where the carrier says it was left, when they say.
   */
  deliveryLocation?: string | null;
  /**
   * Signature name, where the service captured one. Most residential
   * deliveries have none — absence is not evidence of non-delivery.
   */
  deliverySignature?: string | null;
  trackingSubmittedAt?: Date | null;
  trackingSubmitStatus?: string | null;
  labelCost?: string | null;
  costOfGoods?: string | null;
  requestedCarrier?: string | null;
  requestedService?: string | null;
  handlingTimeDays?: number | null;
  shipByAt?: Date | null;
  shipByAlertedAt?: Date | null;
  /**
   * Units this order could NOT be covered from stock — an oversell (0 =
   * normal). Set at detection by recordSale's shortfall; the seller must
   * cancel or refund. See migration 0156.
   */
  oversoldBy: number;
  /**
   * Last time this order's status was reconciled against the platform.
   * NULL = never. Drives the targeted sweeper for orders that fall off
   * page 1 of the sold-list walk. See migration 0157.
   */
  lastStatusCheckAt?: Date | null;
  /**
   * Last time this order's platform CHAT thread was pulled. NULL = never.
   * Separate from lastStatusCheckAt because the cadences differ by an order
   * of magnitude — a buyer question needs answering in minutes, a status
   * reconcile can wait an hour. See migration 0158.
   */
  lastChatCheckAt?: Date | null;
  /**
   * Last time the shipping-tracking poller refreshed this order's tracking. NULL = never. The sweep's cursor
   * (oldest first, NULLS FIRST) so in-transit orders past the batch size can't starve. See migration 1611.
   */
  lastTrackingCheckAt?: Date | null;
  isDisputed: boolean;
  disputeReason?: string | null;
  disputePlatformCaseId?: string | null;
  disputeResolvedAt?: Date | null;
  refundAmount?: string | null;
  refundReason?: string | null;
  refundPlatformId?: string | null;
  refundedAt?: Date | null;
  cancelledAt?: Date | null;
  cancellationReason?: string | null;
  notes?: string | null;
  /**
   * The arrival-condition ask, recorded on the ORDER rather than read off
   * the seller's toggle at review time. The seller can flip that toggle
   * later; what a reviewer needs is what was asked of THIS buyer on THIS
   * delivery — including that they were asked and declined.
   */
  arrivalConditionRequestedAt?: Date | null;
  arrivalConditionSubmittedAt?: Date | null;
  arrivalConditionDeclinedAt?: Date | null;
  /**
   * The courier's proof-of-delivery photo, when one can be obtained.
   * Third-party provenance, which makes it the strongest seal frame we can
   * get — see services/evidence/delivery-photo.ts.
   */
  deliveryPhotoUrl?: string | null;
  /**
   * Where it came from: 'carrier_api:ups' | 'trackified' | 'platform:<p>' | 'pasted' | 'uploaded' (shared delivery-photo-source.ts).
   */
  deliveryPhotoSource?: string | null;
  /**
   * The buyer's OWN purchase-order reference.
   * 
   * A trade buyer's accounts department reconciles on their number, not
   * ours. An order without it is one somebody has to chase by hand, which is
   * the difference between getting paid on day 30 and day 75.
   */
  purchaseOrderRef?: string | null;
  /**
   * Buyer's arrival photos. Always read as a set, for one delivery.
   */
  arrivalConditionPhotos: Array<string>;
  buyerEmail?: string | null;
  /**
   * `'ship'` | `'pickup'` | `'mixed'` — a DERIVED summary of this order's
   * lines, for reads that only need the headline.
   * 
   * The authority is `crossly_order_items.fulfillment_method`: a buyer can
   * collect part of one seller's order and have the rest posted, so the
   * order-level value is 'mixed' whenever its lines disagree. Anything that
   * acts on the difference — buying a label, packing a parcel — must read
   * the lines, not this (migrations 0219, 0220).
   */
  fulfillmentMethod: string;
  /**
   * 1074 — 'email' = the sale was found by the email monitor, not reported by the platform: the order is
   * incomplete (no buyer address, label or confirmed fees) until the platform reports it. NULL = platform-reported.
   */
  source?: string | null;
  /**
   * 1074 — when the platform itself reported this email-found order (same order id). Clears the banner.
   */
  platformConfirmedAt?: Date | null;
  /**
   * The teammate this order is assigned to (team_members.id, migration 1613); NULL = unassigned. Written only
   * through the work-assignment service (api-orders services/work-assignment). Hot table: nullable, no default;
   * the partial index is built CONCURRENTLY in 1613.
   */
  assigneeMemberId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  /**
   * Soft-delete tombstone for bulk-delete on /orders. UI list +
   * count queries filter WHERE deleted_at IS NULL.
   */
  deletedAt?: Date | null;
}

export function ListOrdersItemFromJSON(json: any): ListOrdersItem {
  return ListOrdersItemFromJSONTyped(json, false);
}

export function ListOrdersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListOrdersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'appShare': !exists(json, 'appShare') ? undefined : GetOrderResponseAppShareFromJSON(json['appShare']),
    'trade': !exists(json, 'trade') ? undefined : GetOrderResponseTradeFromJSON(json['trade']),
    'buyerCompany': !exists(json, 'buyerCompany') ? undefined : GetOrderResponseBuyerCompanyFromJSON(json['buyerCompany']),
    'buyerAddress': !exists(json, 'buyerAddress') ? undefined : GetOrderResponseBuyerAddressFromJSON(json['buyerAddress']),
    'salePrice': !exists(json, 'salePrice') ? undefined : json['salePrice'],
    'platformFee': !exists(json, 'platformFee') ? undefined : json['platformFee'],
    'taxCollected': !exists(json, 'taxCollected') ? undefined : json['taxCollected'],
    'shippingCharged': !exists(json, 'shippingCharged') ? undefined : json['shippingCharged'],
    'feeSource': !exists(json, 'feeSource') ? undefined : json['feeSource'],
    'detailsPending': json['detailsPending'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'quantity': json['quantity'],
    'lineItems': !exists(json, 'lineItems') ? undefined : (json['lineItems'] === null ? null : (json['lineItems'] as Array<any>).map(GetOrderResponseLineItemsFromJSON)),
    'id': json['id'],
    'userId': json['userId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'platform': json['platform'],
    'platformOrderId': !exists(json, 'platformOrderId') ? undefined : json['platformOrderId'],
    'orderNumber': !exists(json, 'orderNumber') ? undefined : json['orderNumber'],
    'reportedByAppId': !exists(json, 'reportedByAppId') ? undefined : json['reportedByAppId'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'buyerUsername': !exists(json, 'buyerUsername') ? undefined : json['buyerUsername'],
    'pickupPoint': !exists(json, 'pickupPoint') ? undefined : json['pickupPoint'],
    'consolidationId': !exists(json, 'consolidationId') ? undefined : json['consolidationId'],
    'dutiesCents': json['dutiesCents'],
    'dutiesRefundedAt': !exists(json, 'dutiesRefundedAt') ? undefined : (json['dutiesRefundedAt'] === null ? null : new Date(json['dutiesRefundedAt'])),
    'status': json['status'],
    'salesChannel': json['salesChannel'],
    'channelLocationId': !exists(json, 'channelLocationId') ? undefined : json['channelLocationId'],
    'channel': json['channel'],
    'invoiceId': !exists(json, 'invoiceId') ? undefined : json['invoiceId'],
    'buyerCompanyId': !exists(json, 'buyerCompanyId') ? undefined : json['buyerCompanyId'],
    'packagePresetId': !exists(json, 'packagePresetId') ? undefined : json['packagePresetId'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'service': !exists(json, 'service') ? undefined : json['service'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'easypostShipmentId': !exists(json, 'easypostShipmentId') ? undefined : json['easypostShipmentId'],
    'easypostTrackerId': !exists(json, 'easypostTrackerId') ? undefined : json['easypostTrackerId'],
    'easypostRateId': !exists(json, 'easypostRateId') ? undefined : json['easypostRateId'],
    'shippingLabelUrl': !exists(json, 'shippingLabelUrl') ? undefined : json['shippingLabelUrl'],
    'labelPurchasedAt': !exists(json, 'labelPurchasedAt') ? undefined : (json['labelPurchasedAt'] === null ? null : new Date(json['labelPurchasedAt'])),
    'shippedAt': !exists(json, 'shippedAt') ? undefined : (json['shippedAt'] === null ? null : new Date(json['shippedAt'])),
    'estimatedDelivery': !exists(json, 'estimatedDelivery') ? undefined : json['estimatedDelivery'],
    'deliveredAt': !exists(json, 'deliveredAt') ? undefined : (json['deliveredAt'] === null ? null : new Date(json['deliveredAt'])),
    'carrierStatus': !exists(json, 'carrierStatus') ? undefined : json['carrierStatus'],
    'carrierStatusDetail': !exists(json, 'carrierStatusDetail') ? undefined : json['carrierStatusDetail'],
    'trackingHistory': !exists(json, 'trackingHistory') ? undefined : (json['trackingHistory'] === null ? null : (json['trackingHistory'] as Array<any>).map(GetOrderResponseTrackingHistoryFromJSON)),
    'deliveryLocation': !exists(json, 'deliveryLocation') ? undefined : json['deliveryLocation'],
    'deliverySignature': !exists(json, 'deliverySignature') ? undefined : json['deliverySignature'],
    'trackingSubmittedAt': !exists(json, 'trackingSubmittedAt') ? undefined : (json['trackingSubmittedAt'] === null ? null : new Date(json['trackingSubmittedAt'])),
    'trackingSubmitStatus': !exists(json, 'trackingSubmitStatus') ? undefined : json['trackingSubmitStatus'],
    'labelCost': !exists(json, 'labelCost') ? undefined : json['labelCost'],
    'costOfGoods': !exists(json, 'costOfGoods') ? undefined : json['costOfGoods'],
    'requestedCarrier': !exists(json, 'requestedCarrier') ? undefined : json['requestedCarrier'],
    'requestedService': !exists(json, 'requestedService') ? undefined : json['requestedService'],
    'handlingTimeDays': !exists(json, 'handlingTimeDays') ? undefined : json['handlingTimeDays'],
    'shipByAt': !exists(json, 'shipByAt') ? undefined : (json['shipByAt'] === null ? null : new Date(json['shipByAt'])),
    'shipByAlertedAt': !exists(json, 'shipByAlertedAt') ? undefined : (json['shipByAlertedAt'] === null ? null : new Date(json['shipByAlertedAt'])),
    'oversoldBy': json['oversoldBy'],
    'lastStatusCheckAt': !exists(json, 'lastStatusCheckAt') ? undefined : (json['lastStatusCheckAt'] === null ? null : new Date(json['lastStatusCheckAt'])),
    'lastChatCheckAt': !exists(json, 'lastChatCheckAt') ? undefined : (json['lastChatCheckAt'] === null ? null : new Date(json['lastChatCheckAt'])),
    'lastTrackingCheckAt': !exists(json, 'lastTrackingCheckAt') ? undefined : (json['lastTrackingCheckAt'] === null ? null : new Date(json['lastTrackingCheckAt'])),
    'isDisputed': json['isDisputed'],
    'disputeReason': !exists(json, 'disputeReason') ? undefined : json['disputeReason'],
    'disputePlatformCaseId': !exists(json, 'disputePlatformCaseId') ? undefined : json['disputePlatformCaseId'],
    'disputeResolvedAt': !exists(json, 'disputeResolvedAt') ? undefined : (json['disputeResolvedAt'] === null ? null : new Date(json['disputeResolvedAt'])),
    'refundAmount': !exists(json, 'refundAmount') ? undefined : json['refundAmount'],
    'refundReason': !exists(json, 'refundReason') ? undefined : json['refundReason'],
    'refundPlatformId': !exists(json, 'refundPlatformId') ? undefined : json['refundPlatformId'],
    'refundedAt': !exists(json, 'refundedAt') ? undefined : (json['refundedAt'] === null ? null : new Date(json['refundedAt'])),
    'cancelledAt': !exists(json, 'cancelledAt') ? undefined : (json['cancelledAt'] === null ? null : new Date(json['cancelledAt'])),
    'cancellationReason': !exists(json, 'cancellationReason') ? undefined : json['cancellationReason'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'arrivalConditionRequestedAt': !exists(json, 'arrivalConditionRequestedAt') ? undefined : (json['arrivalConditionRequestedAt'] === null ? null : new Date(json['arrivalConditionRequestedAt'])),
    'arrivalConditionSubmittedAt': !exists(json, 'arrivalConditionSubmittedAt') ? undefined : (json['arrivalConditionSubmittedAt'] === null ? null : new Date(json['arrivalConditionSubmittedAt'])),
    'arrivalConditionDeclinedAt': !exists(json, 'arrivalConditionDeclinedAt') ? undefined : (json['arrivalConditionDeclinedAt'] === null ? null : new Date(json['arrivalConditionDeclinedAt'])),
    'deliveryPhotoUrl': !exists(json, 'deliveryPhotoUrl') ? undefined : json['deliveryPhotoUrl'],
    'deliveryPhotoSource': !exists(json, 'deliveryPhotoSource') ? undefined : json['deliveryPhotoSource'],
    'purchaseOrderRef': !exists(json, 'purchaseOrderRef') ? undefined : json['purchaseOrderRef'],
    'arrivalConditionPhotos': json['arrivalConditionPhotos'],
    'buyerEmail': !exists(json, 'buyerEmail') ? undefined : json['buyerEmail'],
    'fulfillmentMethod': json['fulfillmentMethod'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'platformConfirmedAt': !exists(json, 'platformConfirmedAt') ? undefined : (json['platformConfirmedAt'] === null ? null : new Date(json['platformConfirmedAt'])),
    'assigneeMemberId': !exists(json, 'assigneeMemberId') ? undefined : json['assigneeMemberId'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'deletedAt': !exists(json, 'deletedAt') ? undefined : (json['deletedAt'] === null ? null : new Date(json['deletedAt'])),
  };
}

export function ListOrdersItemToJSON(value?: ListOrdersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'appShare': GetOrderResponseAppShareToJSON(value.appShare),
    'trade': GetOrderResponseTradeToJSON(value.trade),
    'buyerCompany': GetOrderResponseBuyerCompanyToJSON(value.buyerCompany),
    'buyerAddress': GetOrderResponseBuyerAddressToJSON(value.buyerAddress),
    'salePrice': value.salePrice,
    'platformFee': value.platformFee,
    'taxCollected': value.taxCollected,
    'shippingCharged': value.shippingCharged,
    'feeSource': value.feeSource,
    'detailsPending': value.detailsPending,
    'sku': value.sku,
    'quantity': value.quantity,
    'lineItems': value.lineItems === undefined ? undefined : (value.lineItems === null ? null : (value.lineItems as Array<any>).map(GetOrderResponseLineItemsToJSON)),
    'id': value.id,
    'userId': value.userId,
    'inventoryItemId': value.inventoryItemId,
    'listingId': value.listingId,
    'platformListingId': value.platformListingId,
    'platform': value.platform,
    'platformOrderId': value.platformOrderId,
    'orderNumber': value.orderNumber,
    'reportedByAppId': value.reportedByAppId,
    'storefrontId': value.storefrontId,
    'buyerUsername': value.buyerUsername,
    'pickupPoint': value.pickupPoint,
    'consolidationId': value.consolidationId,
    'dutiesCents': value.dutiesCents,
    'dutiesRefundedAt': value.dutiesRefundedAt === undefined ? undefined : (value.dutiesRefundedAt === null ? null : value.dutiesRefundedAt.toISOString()),
    'status': value.status,
    'salesChannel': value.salesChannel,
    'channelLocationId': value.channelLocationId,
    'channel': value.channel,
    'invoiceId': value.invoiceId,
    'buyerCompanyId': value.buyerCompanyId,
    'packagePresetId': value.packagePresetId,
    'carrier': value.carrier,
    'service': value.service,
    'trackingNumber': value.trackingNumber,
    'easypostShipmentId': value.easypostShipmentId,
    'easypostTrackerId': value.easypostTrackerId,
    'easypostRateId': value.easypostRateId,
    'shippingLabelUrl': value.shippingLabelUrl,
    'labelPurchasedAt': value.labelPurchasedAt === undefined ? undefined : (value.labelPurchasedAt === null ? null : value.labelPurchasedAt.toISOString()),
    'shippedAt': value.shippedAt === undefined ? undefined : (value.shippedAt === null ? null : value.shippedAt.toISOString()),
    'estimatedDelivery': value.estimatedDelivery,
    'deliveredAt': value.deliveredAt === undefined ? undefined : (value.deliveredAt === null ? null : value.deliveredAt.toISOString()),
    'carrierStatus': value.carrierStatus,
    'carrierStatusDetail': value.carrierStatusDetail,
    'trackingHistory': value.trackingHistory === undefined ? undefined : (value.trackingHistory === null ? null : (value.trackingHistory as Array<any>).map(GetOrderResponseTrackingHistoryToJSON)),
    'deliveryLocation': value.deliveryLocation,
    'deliverySignature': value.deliverySignature,
    'trackingSubmittedAt': value.trackingSubmittedAt === undefined ? undefined : (value.trackingSubmittedAt === null ? null : value.trackingSubmittedAt.toISOString()),
    'trackingSubmitStatus': value.trackingSubmitStatus,
    'labelCost': value.labelCost,
    'costOfGoods': value.costOfGoods,
    'requestedCarrier': value.requestedCarrier,
    'requestedService': value.requestedService,
    'handlingTimeDays': value.handlingTimeDays,
    'shipByAt': value.shipByAt === undefined ? undefined : (value.shipByAt === null ? null : value.shipByAt.toISOString()),
    'shipByAlertedAt': value.shipByAlertedAt === undefined ? undefined : (value.shipByAlertedAt === null ? null : value.shipByAlertedAt.toISOString()),
    'oversoldBy': value.oversoldBy,
    'lastStatusCheckAt': value.lastStatusCheckAt === undefined ? undefined : (value.lastStatusCheckAt === null ? null : value.lastStatusCheckAt.toISOString()),
    'lastChatCheckAt': value.lastChatCheckAt === undefined ? undefined : (value.lastChatCheckAt === null ? null : value.lastChatCheckAt.toISOString()),
    'lastTrackingCheckAt': value.lastTrackingCheckAt === undefined ? undefined : (value.lastTrackingCheckAt === null ? null : value.lastTrackingCheckAt.toISOString()),
    'isDisputed': value.isDisputed,
    'disputeReason': value.disputeReason,
    'disputePlatformCaseId': value.disputePlatformCaseId,
    'disputeResolvedAt': value.disputeResolvedAt === undefined ? undefined : (value.disputeResolvedAt === null ? null : value.disputeResolvedAt.toISOString()),
    'refundAmount': value.refundAmount,
    'refundReason': value.refundReason,
    'refundPlatformId': value.refundPlatformId,
    'refundedAt': value.refundedAt === undefined ? undefined : (value.refundedAt === null ? null : value.refundedAt.toISOString()),
    'cancelledAt': value.cancelledAt === undefined ? undefined : (value.cancelledAt === null ? null : value.cancelledAt.toISOString()),
    'cancellationReason': value.cancellationReason,
    'notes': value.notes,
    'arrivalConditionRequestedAt': value.arrivalConditionRequestedAt === undefined ? undefined : (value.arrivalConditionRequestedAt === null ? null : value.arrivalConditionRequestedAt.toISOString()),
    'arrivalConditionSubmittedAt': value.arrivalConditionSubmittedAt === undefined ? undefined : (value.arrivalConditionSubmittedAt === null ? null : value.arrivalConditionSubmittedAt.toISOString()),
    'arrivalConditionDeclinedAt': value.arrivalConditionDeclinedAt === undefined ? undefined : (value.arrivalConditionDeclinedAt === null ? null : value.arrivalConditionDeclinedAt.toISOString()),
    'deliveryPhotoUrl': value.deliveryPhotoUrl,
    'deliveryPhotoSource': value.deliveryPhotoSource,
    'purchaseOrderRef': value.purchaseOrderRef,
    'arrivalConditionPhotos': value.arrivalConditionPhotos,
    'buyerEmail': value.buyerEmail,
    'fulfillmentMethod': value.fulfillmentMethod,
    'source': value.source,
    'platformConfirmedAt': value.platformConfirmedAt === undefined ? undefined : (value.platformConfirmedAt === null ? null : value.platformConfirmedAt.toISOString()),
    'assigneeMemberId': value.assigneeMemberId,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'deletedAt': value.deletedAt === undefined ? undefined : (value.deletedAt === null ? null : value.deletedAt.toISOString()),
  };
}

