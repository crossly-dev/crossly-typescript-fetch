import { exists, mapValues } from '../../runtime.ts';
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'source': json['source'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'service': !exists(json, 'service') ? undefined : json['service'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'orderId': json['orderId'],
    'lengthIn': !exists(json, 'lengthIn') ? undefined : json['lengthIn'],
    'widthIn': !exists(json, 'widthIn') ? undefined : json['widthIn'],
    'heightIn': !exists(json, 'heightIn') ? undefined : json['heightIn'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'labelQrUrl': !exists(json, 'labelQrUrl') ? undefined : json['labelQrUrl'],
    'labelCostCents': !exists(json, 'labelCostCents') ? undefined : json['labelCostCents'],
    'shippoShipmentId': !exists(json, 'shippoShipmentId') ? undefined : json['shippoShipmentId'],
    'trackingRegisteredAt': !exists(json, 'trackingRegisteredAt') ? undefined : (json['trackingRegisteredAt'] === null ? null : new Date(json['trackingRegisteredAt'])),
    'voidedAt': !exists(json, 'voidedAt') ? undefined : (json['voidedAt'] === null ? null : new Date(json['voidedAt'])),
    'presetId': !exists(json, 'presetId') ? undefined : json['presetId'],
    'labelPrintedAt': !exists(json, 'labelPrintedAt') ? undefined : (json['labelPrintedAt'] === null ? null : new Date(json['labelPrintedAt'])),
    'labelPrintJobId': !exists(json, 'labelPrintJobId') ? undefined : json['labelPrintJobId'],
  };
}

export function GetOrderShipmentResponseDataToJSON(value?: GetOrderShipmentResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

