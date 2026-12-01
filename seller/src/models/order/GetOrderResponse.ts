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

export interface GetOrderResponse {
  appShare?: GetOrderResponseAppShare | null;
  carrierTracking: GetOrderResponseCarrierTrackingEnum;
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
   * Units on the order (order.created `quantity`).
   */
  quantity: number;
  lineItems: Array<GetOrderResponseLineItems>;
  id: string;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  platform: string;
  status: string;
  notes?: string | null;
  storefrontId?: string | null;
  source?: string | null;
  assigneeMemberId?: string | null;
  inventoryItemId?: string | null;
  listingId?: string | null;
  platformListingId?: string | null;
  handlingTimeDays?: number | null;
  platformOrderId?: string | null;
  orderNumber?: string | null;
  reportedByAppId?: string | null;
  buyerUsername?: string | null;
  pickupPoint?: { [key: string]: any; } | null;
  consolidationId?: string | null;
  dutiesCents: number;
  dutiesRefundedAt?: Date | null;
  salesChannel: string;
  channelLocationId?: string | null;
  channel: string;
  invoiceId?: string | null;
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
  trackingHistory?: Array<GetOrderResponseTrackingHistory> | null;
  deliveryLocation?: string | null;
  deliverySignature?: string | null;
  trackingSubmittedAt?: Date | null;
  trackingSubmitStatus?: string | null;
  labelCost?: string | null;
  costOfGoods?: string | null;
  requestedCarrier?: string | null;
  requestedService?: string | null;
  shipByAt?: Date | null;
  shipByAlertedAt?: Date | null;
  oversoldBy: number;
  lastStatusCheckAt?: Date | null;
  lastChatCheckAt?: Date | null;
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
  arrivalConditionRequestedAt?: Date | null;
  arrivalConditionSubmittedAt?: Date | null;
  arrivalConditionDeclinedAt?: Date | null;
  deliveryPhotoUrl?: string | null;
  deliveryPhotoSource?: string | null;
  purchaseOrderRef?: string | null;
  arrivalConditionPhotos: Array<string>;
  buyerEmail?: string | null;
  fulfillmentMethod: string;
  platformConfirmedAt?: Date | null;
  deletedAt?: Date | null;
}

export enum GetOrderResponseCarrierTrackingEnum {
  Off = 'off',
  Platform = 'platform',
  Crossly = 'crossly',
  None = 'none',
  CrosslyLabel = 'crossly_label'
}

export function GetOrderResponseFromJSON(json: any): GetOrderResponse {
  return GetOrderResponseFromJSONTyped(json, false);
}

export function GetOrderResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'appShare': !exists(json, 'appShare') ? undefined : GetOrderResponseAppShareFromJSON(json['appShare']),
    'carrierTracking': json['carrierTracking'],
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
    'lineItems': ((json['lineItems'] as Array<any>).map(GetOrderResponseLineItemsFromJSON)),
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'userId': json['userId'],
    'platform': json['platform'],
    'status': json['status'],
    'notes': !exists(json, 'notes') ? undefined : json['notes'],
    'storefrontId': !exists(json, 'storefrontId') ? undefined : json['storefrontId'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'assigneeMemberId': !exists(json, 'assigneeMemberId') ? undefined : json['assigneeMemberId'],
    'inventoryItemId': !exists(json, 'inventoryItemId') ? undefined : json['inventoryItemId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'handlingTimeDays': !exists(json, 'handlingTimeDays') ? undefined : json['handlingTimeDays'],
    'platformOrderId': !exists(json, 'platformOrderId') ? undefined : json['platformOrderId'],
    'orderNumber': !exists(json, 'orderNumber') ? undefined : json['orderNumber'],
    'reportedByAppId': !exists(json, 'reportedByAppId') ? undefined : json['reportedByAppId'],
    'buyerUsername': !exists(json, 'buyerUsername') ? undefined : json['buyerUsername'],
    'pickupPoint': !exists(json, 'pickupPoint') ? undefined : json['pickupPoint'],
    'consolidationId': !exists(json, 'consolidationId') ? undefined : json['consolidationId'],
    'dutiesCents': json['dutiesCents'],
    'dutiesRefundedAt': !exists(json, 'dutiesRefundedAt') ? undefined : (json['dutiesRefundedAt'] === null ? null : new Date(json['dutiesRefundedAt'])),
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
    'arrivalConditionRequestedAt': !exists(json, 'arrivalConditionRequestedAt') ? undefined : (json['arrivalConditionRequestedAt'] === null ? null : new Date(json['arrivalConditionRequestedAt'])),
    'arrivalConditionSubmittedAt': !exists(json, 'arrivalConditionSubmittedAt') ? undefined : (json['arrivalConditionSubmittedAt'] === null ? null : new Date(json['arrivalConditionSubmittedAt'])),
    'arrivalConditionDeclinedAt': !exists(json, 'arrivalConditionDeclinedAt') ? undefined : (json['arrivalConditionDeclinedAt'] === null ? null : new Date(json['arrivalConditionDeclinedAt'])),
    'deliveryPhotoUrl': !exists(json, 'deliveryPhotoUrl') ? undefined : json['deliveryPhotoUrl'],
    'deliveryPhotoSource': !exists(json, 'deliveryPhotoSource') ? undefined : json['deliveryPhotoSource'],
    'purchaseOrderRef': !exists(json, 'purchaseOrderRef') ? undefined : json['purchaseOrderRef'],
    'arrivalConditionPhotos': json['arrivalConditionPhotos'],
    'buyerEmail': !exists(json, 'buyerEmail') ? undefined : json['buyerEmail'],
    'fulfillmentMethod': json['fulfillmentMethod'],
    'platformConfirmedAt': !exists(json, 'platformConfirmedAt') ? undefined : (json['platformConfirmedAt'] === null ? null : new Date(json['platformConfirmedAt'])),
    'deletedAt': !exists(json, 'deletedAt') ? undefined : (json['deletedAt'] === null ? null : new Date(json['deletedAt'])),
  };
}

export function GetOrderResponseToJSON(value?: GetOrderResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'appShare': GetOrderResponseAppShareToJSON(value.appShare),
    'carrierTracking': value.carrierTracking,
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
    'lineItems': ((value.lineItems as Array<any>).map(GetOrderResponseLineItemsToJSON)),
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'userId': value.userId,
    'platform': value.platform,
    'status': value.status,
    'notes': value.notes,
    'storefrontId': value.storefrontId,
    'source': value.source,
    'assigneeMemberId': value.assigneeMemberId,
    'inventoryItemId': value.inventoryItemId,
    'listingId': value.listingId,
    'platformListingId': value.platformListingId,
    'handlingTimeDays': value.handlingTimeDays,
    'platformOrderId': value.platformOrderId,
    'orderNumber': value.orderNumber,
    'reportedByAppId': value.reportedByAppId,
    'buyerUsername': value.buyerUsername,
    'pickupPoint': value.pickupPoint,
    'consolidationId': value.consolidationId,
    'dutiesCents': value.dutiesCents,
    'dutiesRefundedAt': value.dutiesRefundedAt === undefined ? undefined : (value.dutiesRefundedAt === null ? null : value.dutiesRefundedAt.toISOString()),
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
    'arrivalConditionRequestedAt': value.arrivalConditionRequestedAt === undefined ? undefined : (value.arrivalConditionRequestedAt === null ? null : value.arrivalConditionRequestedAt.toISOString()),
    'arrivalConditionSubmittedAt': value.arrivalConditionSubmittedAt === undefined ? undefined : (value.arrivalConditionSubmittedAt === null ? null : value.arrivalConditionSubmittedAt.toISOString()),
    'arrivalConditionDeclinedAt': value.arrivalConditionDeclinedAt === undefined ? undefined : (value.arrivalConditionDeclinedAt === null ? null : value.arrivalConditionDeclinedAt.toISOString()),
    'deliveryPhotoUrl': value.deliveryPhotoUrl,
    'deliveryPhotoSource': value.deliveryPhotoSource,
    'purchaseOrderRef': value.purchaseOrderRef,
    'arrivalConditionPhotos': value.arrivalConditionPhotos,
    'buyerEmail': value.buyerEmail,
    'fulfillmentMethod': value.fulfillmentMethod,
    'platformConfirmedAt': value.platformConfirmedAt === undefined ? undefined : (value.platformConfirmedAt === null ? null : value.platformConfirmedAt.toISOString()),
    'deletedAt': value.deletedAt === undefined ? undefined : (value.deletedAt === null ? null : value.deletedAt.toISOString()),
  };
}

