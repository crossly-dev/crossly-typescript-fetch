import { exists } from '../../runtime.ts';
export interface GetOrderShipmentResponseData {
	id: string;
	createdAt: Date;
	userId: string;
	source: string;
	weightOz?: string | null;
	carrier?: string | null;
	service?: string | null;
	trackingNumber?: string | null;
	orderId: string;
	lengthIn?: string | null;
	widthIn?: string | null;
	heightIn?: string | null;
	labelUrl?: string | null;
	labelQrUrl?: string | null;
	labelCostCents?: number | null;
	shippoShipmentId?: string | null;
	trackingRegisteredAt?: Date | null;
	voidedAt?: Date | null;
	presetId?: string | null;
	labelPrintedAt?: Date | null;
	labelPrintJobId?: string | null;
}
export function GetOrderShipmentResponseDataFromJSON(json: any): GetOrderShipmentResponseData {
	return GetOrderShipmentResponseDataFromJSONTyped(json, false);
}
export function GetOrderShipmentResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderShipmentResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'source': json['source'],
		'weightOz': json['weightOz'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'service': json['service'] ?? undefined,
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'orderId': json['orderId'],
		'lengthIn': json['lengthIn'] ?? undefined,
		'widthIn': json['widthIn'] ?? undefined,
		'heightIn': json['heightIn'] ?? undefined,
		'labelUrl': json['labelUrl'] ?? undefined,
		'labelQrUrl': json['labelQrUrl'] ?? undefined,
		'labelCostCents': json['labelCostCents'] ?? undefined,
		'shippoShipmentId': json['shippoShipmentId'] ?? undefined,
		'trackingRegisteredAt': !exists(json, 'trackingRegisteredAt') ? undefined : (json['trackingRegisteredAt'] === null ? null : new Date(json['trackingRegisteredAt'])),
		'voidedAt': !exists(json, 'voidedAt') ? undefined : (json['voidedAt'] === null ? null : new Date(json['voidedAt'])),
		'presetId': json['presetId'] ?? undefined,
		'labelPrintedAt': !exists(json, 'labelPrintedAt') ? undefined : (json['labelPrintedAt'] === null ? null : new Date(json['labelPrintedAt'])),
		'labelPrintJobId': json['labelPrintJobId'] ?? undefined,
	};
}
export function GetOrderShipmentResponseDataToJSON(value?: GetOrderShipmentResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'createdAt': (value.createdAt.toISOString()),
		'userId': value.userId,
		'source': value.source,
		'weightOz': value.weightOz,
		'carrier': value.carrier,
		'service': value.service,
		'trackingNumber': value.trackingNumber,
		'orderId': value.orderId,
		'lengthIn': value.lengthIn,
		'widthIn': value.widthIn,
		'heightIn': value.heightIn,
		'labelUrl': value.labelUrl,
		'labelQrUrl': value.labelQrUrl,
		'labelCostCents': value.labelCostCents,
		'shippoShipmentId': value.shippoShipmentId,
		'trackingRegisteredAt': value.trackingRegisteredAt === undefined ? undefined : (value.trackingRegisteredAt === null ? null : value.trackingRegisteredAt.toISOString()),
		'voidedAt': value.voidedAt === undefined ? undefined : (value.voidedAt === null ? null : value.voidedAt.toISOString()),
		'presetId': value.presetId,
		'labelPrintedAt': value.labelPrintedAt === undefined ? undefined : (value.labelPrintedAt === null ? null : value.labelPrintedAt.toISOString()),
		'labelPrintJobId': value.labelPrintJobId,
	};
}
