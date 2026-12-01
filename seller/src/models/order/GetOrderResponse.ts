import { exists } from '../../runtime.ts';
import { GetOrderResponseAppShare, GetOrderResponseAppShareFromJSON, GetOrderResponseAppShareToJSON } from './GetOrderResponseAppShare.ts';
import { GetOrderResponseBuyerAddress, GetOrderResponseBuyerAddressFromJSON, GetOrderResponseBuyerAddressToJSON } from './GetOrderResponseBuyerAddress.ts';
import { GetOrderResponseBuyerCompany, GetOrderResponseBuyerCompanyFromJSON, GetOrderResponseBuyerCompanyToJSON } from './GetOrderResponseBuyerCompany.ts';
import { GetOrderResponseLineItems, GetOrderResponseLineItemsFromJSON, GetOrderResponseLineItemsToJSON } from './GetOrderResponseLineItems.ts';
import { GetOrderResponseTrackingHistory, GetOrderResponseTrackingHistoryFromJSON, GetOrderResponseTrackingHistoryToJSON } from './GetOrderResponseTrackingHistory.ts';
import { GetOrderResponseTrade, GetOrderResponseTradeFromJSON, GetOrderResponseTradeToJSON } from './GetOrderResponseTrade.ts';
export interface GetOrderResponse {
	appShare?: GetOrderResponseAppShare | null;
	carrierTracking: GetOrderResponseCarrierTrackingEnum;
	trade?: GetOrderResponseTrade | null;
	buyerCompany?: GetOrderResponseBuyerCompany | null;
	buyerAddress?: GetOrderResponseBuyerAddress | null;
	/** DOLLARS (numbers, as order.created sends them). null = not known (no sale row, or details pending). */
	salePrice?: number | null;
	platformFee?: number | null;
	taxCollected?: number | null;
	shippingCharged?: number | null;
	/** 'exact' (the marketplace's charged fee) | 'estimated'. */
	feeSource?: string | null;
	detailsPending: boolean;
	/** The listing's SKU (order.created `sku`). */
	sku?: string | null;
	/** Units on the order (order.created `quantity`). */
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
	if (json == null) return json;
	return {
		'appShare': !exists(json, 'appShare') ? undefined : GetOrderResponseAppShareFromJSON(json['appShare']),
		'carrierTracking': json['carrierTracking'],
		'trade': !exists(json, 'trade') ? undefined : GetOrderResponseTradeFromJSON(json['trade']),
		'buyerCompany': !exists(json, 'buyerCompany') ? undefined : GetOrderResponseBuyerCompanyFromJSON(json['buyerCompany']),
		'buyerAddress': !exists(json, 'buyerAddress') ? undefined : GetOrderResponseBuyerAddressFromJSON(json['buyerAddress']),
		'salePrice': json['salePrice'] ?? undefined,
		'platformFee': json['platformFee'] ?? undefined,
		'taxCollected': json['taxCollected'] ?? undefined,
		'shippingCharged': json['shippingCharged'] ?? undefined,
		'feeSource': json['feeSource'] ?? undefined,
		'detailsPending': json['detailsPending'],
		'sku': json['sku'] ?? undefined,
		'quantity': json['quantity'],
		'lineItems': ((json['lineItems'] as Array<any>).map(GetOrderResponseLineItemsFromJSON)),
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'updatedAt': (new Date(json['updatedAt'])),
		'userId': json['userId'],
		'platform': json['platform'],
		'status': json['status'],
		'notes': json['notes'] ?? undefined,
		'storefrontId': json['storefrontId'] ?? undefined,
		'source': json['source'] ?? undefined,
		'assigneeMemberId': json['assigneeMemberId'] ?? undefined,
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
		'platformListingId': json['platformListingId'] ?? undefined,
		'handlingTimeDays': json['handlingTimeDays'] ?? undefined,
		'platformOrderId': json['platformOrderId'] ?? undefined,
		'orderNumber': json['orderNumber'] ?? undefined,
		'reportedByAppId': json['reportedByAppId'] ?? undefined,
		'buyerUsername': json['buyerUsername'] ?? undefined,
		'pickupPoint': json['pickupPoint'] ?? undefined,
		'consolidationId': json['consolidationId'] ?? undefined,
		'dutiesCents': json['dutiesCents'],
		'dutiesRefundedAt': !exists(json, 'dutiesRefundedAt') ? undefined : (json['dutiesRefundedAt'] === null ? null : new Date(json['dutiesRefundedAt'])),
		'salesChannel': json['salesChannel'],
		'channelLocationId': json['channelLocationId'] ?? undefined,
		'channel': json['channel'],
		'invoiceId': json['invoiceId'] ?? undefined,
		'buyerCompanyId': json['buyerCompanyId'] ?? undefined,
		'packagePresetId': json['packagePresetId'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'service': json['service'] ?? undefined,
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'easypostShipmentId': json['easypostShipmentId'] ?? undefined,
		'easypostTrackerId': json['easypostTrackerId'] ?? undefined,
		'easypostRateId': json['easypostRateId'] ?? undefined,
		'shippingLabelUrl': json['shippingLabelUrl'] ?? undefined,
		'labelPurchasedAt': !exists(json, 'labelPurchasedAt') ? undefined : (json['labelPurchasedAt'] === null ? null : new Date(json['labelPurchasedAt'])),
		'shippedAt': !exists(json, 'shippedAt') ? undefined : (json['shippedAt'] === null ? null : new Date(json['shippedAt'])),
		'estimatedDelivery': json['estimatedDelivery'] ?? undefined,
		'deliveredAt': !exists(json, 'deliveredAt') ? undefined : (json['deliveredAt'] === null ? null : new Date(json['deliveredAt'])),
		'carrierStatus': json['carrierStatus'] ?? undefined,
		'carrierStatusDetail': json['carrierStatusDetail'] ?? undefined,
		'trackingHistory': !exists(json, 'trackingHistory') ? undefined : (json['trackingHistory'] === null ? null : (json['trackingHistory'] as Array<any>).map(GetOrderResponseTrackingHistoryFromJSON)),
		'deliveryLocation': json['deliveryLocation'] ?? undefined,
		'deliverySignature': json['deliverySignature'] ?? undefined,
		'trackingSubmittedAt': !exists(json, 'trackingSubmittedAt') ? undefined : (json['trackingSubmittedAt'] === null ? null : new Date(json['trackingSubmittedAt'])),
		'trackingSubmitStatus': json['trackingSubmitStatus'] ?? undefined,
		'labelCost': json['labelCost'] ?? undefined,
		'costOfGoods': json['costOfGoods'] ?? undefined,
		'requestedCarrier': json['requestedCarrier'] ?? undefined,
		'requestedService': json['requestedService'] ?? undefined,
		'shipByAt': !exists(json, 'shipByAt') ? undefined : (json['shipByAt'] === null ? null : new Date(json['shipByAt'])),
		'shipByAlertedAt': !exists(json, 'shipByAlertedAt') ? undefined : (json['shipByAlertedAt'] === null ? null : new Date(json['shipByAlertedAt'])),
		'oversoldBy': json['oversoldBy'],
		'lastStatusCheckAt': !exists(json, 'lastStatusCheckAt') ? undefined : (json['lastStatusCheckAt'] === null ? null : new Date(json['lastStatusCheckAt'])),
		'lastChatCheckAt': !exists(json, 'lastChatCheckAt') ? undefined : (json['lastChatCheckAt'] === null ? null : new Date(json['lastChatCheckAt'])),
		'lastTrackingCheckAt': !exists(json, 'lastTrackingCheckAt') ? undefined : (json['lastTrackingCheckAt'] === null ? null : new Date(json['lastTrackingCheckAt'])),
		'isDisputed': json['isDisputed'],
		'disputeReason': json['disputeReason'] ?? undefined,
		'disputePlatformCaseId': json['disputePlatformCaseId'] ?? undefined,
		'disputeResolvedAt': !exists(json, 'disputeResolvedAt') ? undefined : (json['disputeResolvedAt'] === null ? null : new Date(json['disputeResolvedAt'])),
		'refundAmount': json['refundAmount'] ?? undefined,
		'refundReason': json['refundReason'] ?? undefined,
		'refundPlatformId': json['refundPlatformId'] ?? undefined,
		'refundedAt': !exists(json, 'refundedAt') ? undefined : (json['refundedAt'] === null ? null : new Date(json['refundedAt'])),
		'cancelledAt': !exists(json, 'cancelledAt') ? undefined : (json['cancelledAt'] === null ? null : new Date(json['cancelledAt'])),
		'cancellationReason': json['cancellationReason'] ?? undefined,
		'arrivalConditionRequestedAt': !exists(json, 'arrivalConditionRequestedAt') ? undefined : (json['arrivalConditionRequestedAt'] === null ? null : new Date(json['arrivalConditionRequestedAt'])),
		'arrivalConditionSubmittedAt': !exists(json, 'arrivalConditionSubmittedAt') ? undefined : (json['arrivalConditionSubmittedAt'] === null ? null : new Date(json['arrivalConditionSubmittedAt'])),
		'arrivalConditionDeclinedAt': !exists(json, 'arrivalConditionDeclinedAt') ? undefined : (json['arrivalConditionDeclinedAt'] === null ? null : new Date(json['arrivalConditionDeclinedAt'])),
		'deliveryPhotoUrl': json['deliveryPhotoUrl'] ?? undefined,
		'deliveryPhotoSource': json['deliveryPhotoSource'] ?? undefined,
		'purchaseOrderRef': json['purchaseOrderRef'] ?? undefined,
		'arrivalConditionPhotos': json['arrivalConditionPhotos'],
		'buyerEmail': json['buyerEmail'] ?? undefined,
		'fulfillmentMethod': json['fulfillmentMethod'],
		'platformConfirmedAt': !exists(json, 'platformConfirmedAt') ? undefined : (json['platformConfirmedAt'] === null ? null : new Date(json['platformConfirmedAt'])),
		'deletedAt': !exists(json, 'deletedAt') ? undefined : (json['deletedAt'] === null ? null : new Date(json['deletedAt'])),
	};
}
export function GetOrderResponseToJSON(value?: GetOrderResponse | null): any {
	if (value == null) return value;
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
