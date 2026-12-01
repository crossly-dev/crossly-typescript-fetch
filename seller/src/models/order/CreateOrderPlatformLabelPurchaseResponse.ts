import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderWhatnotShipmentResponseShipment,
  GetOrderWhatnotShipmentResponseShipmentFromJSON,
  GetOrderWhatnotShipmentResponseShipmentFromJSONTyped,
  GetOrderWhatnotShipmentResponseShipmentToJSON,
} from './GetOrderWhatnotShipmentResponseShipment.ts';

export interface CreateOrderPlatformLabelPurchaseResponse {
  shipment?: GetOrderWhatnotShipmentResponseShipment;
  recorded?: boolean;
  ok?: boolean;
  /**
   * Absent for an additional label, which Poshmark delivers only by email.
   */
  downloadUrl?: string | null;
  /**
   * True when the label exists only in the seller's inbox.
   */
  emailOnly?: boolean;
  labelUrl?: string;
  trackingNumber?: string | null;
  carrier?: string | null;
  service?: string | null;
  documentKind?: string | null;
  webUrl?: string | null;
  pending?: boolean;
  message?: string;
}

export function CreateOrderPlatformLabelPurchaseResponseFromJSON(json: any): CreateOrderPlatformLabelPurchaseResponse {
  return CreateOrderPlatformLabelPurchaseResponseFromJSONTyped(json, false);
}

export function CreateOrderPlatformLabelPurchaseResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPlatformLabelPurchaseResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shipment': !exists(json, 'shipment') ? undefined : GetOrderWhatnotShipmentResponseShipmentFromJSON(json['shipment']),
    'recorded': !exists(json, 'recorded') ? undefined : json['recorded'],
    'ok': !exists(json, 'ok') ? undefined : json['ok'],
    'downloadUrl': !exists(json, 'downloadUrl') ? undefined : json['downloadUrl'],
    'emailOnly': !exists(json, 'emailOnly') ? undefined : json['emailOnly'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'service': !exists(json, 'service') ? undefined : json['service'],
    'documentKind': !exists(json, 'documentKind') ? undefined : json['documentKind'],
    'webUrl': !exists(json, 'webUrl') ? undefined : json['webUrl'],
    'pending': !exists(json, 'pending') ? undefined : json['pending'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function CreateOrderPlatformLabelPurchaseResponseToJSON(value?: CreateOrderPlatformLabelPurchaseResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shipment': GetOrderWhatnotShipmentResponseShipmentToJSON(value.shipment),
    'recorded': value.recorded,
    'ok': value.ok,
    'downloadUrl': value.downloadUrl,
    'emailOnly': value.emailOnly,
    'labelUrl': value.labelUrl,
    'trackingNumber': value.trackingNumber,
    'carrier': value.carrier,
    'service': value.service,
    'documentKind': value.documentKind,
    'webUrl': value.webUrl,
    'pending': value.pending,
    'message': value.message,
  };
}

