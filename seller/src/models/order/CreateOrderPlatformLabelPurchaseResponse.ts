import { exists } from '../../runtime.ts';
import { GetOrderWhatnotShipmentResponseShipment, GetOrderWhatnotShipmentResponseShipmentFromJSON, GetOrderWhatnotShipmentResponseShipmentToJSON } from './GetOrderWhatnotShipmentResponseShipment.ts';
export interface CreateOrderPlatformLabelPurchaseResponse {
	shipment?: GetOrderWhatnotShipmentResponseShipment;
	recorded?: boolean;
	ok?: boolean;
	/** Absent for an additional label, which Poshmark delivers only by email. */
	downloadUrl?: string | null;
	/** True when the label exists only in the seller's inbox. */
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
	if (json == null) return json;
	return {
		'shipment': !exists(json, 'shipment') ? undefined : GetOrderWhatnotShipmentResponseShipmentFromJSON(json['shipment']),
		'recorded': json['recorded'] ?? undefined,
		'ok': json['ok'] ?? undefined,
		'downloadUrl': json['downloadUrl'] ?? undefined,
		'emailOnly': json['emailOnly'] ?? undefined,
		'labelUrl': json['labelUrl'] ?? undefined,
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'service': json['service'] ?? undefined,
		'documentKind': json['documentKind'] ?? undefined,
		'webUrl': json['webUrl'] ?? undefined,
		'pending': json['pending'] ?? undefined,
		'message': json['message'] ?? undefined,
	};
}
export function CreateOrderPlatformLabelPurchaseResponseToJSON(value?: CreateOrderPlatformLabelPurchaseResponse | null): any {
	if (value == null) return value;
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
