import { exists } from '../../runtime.ts';
import { GetOrderWhatnotShipmentResponseShipmentDimensionsIn, GetOrderWhatnotShipmentResponseShipmentDimensionsInFromJSON, GetOrderWhatnotShipmentResponseShipmentDimensionsInToJSON } from './GetOrderWhatnotShipmentResponseShipmentDimensionsIn.ts';
export interface GetOrderWhatnotShipmentResponseShipment {
	shipmentId: string;
	status?: string | null;
	labelUrl?: string | null;
	trackingNumber?: string | null;
	trackingUrl?: string | null;
	carrier?: string | null;
	service?: string | null;
	canGenerateLabel: boolean;
	requiresFlatRateBoxSelection: boolean;
	weightOz?: number | null;
	dimensionsIn?: GetOrderWhatnotShipmentResponseShipmentDimensionsIn | null;
}
export function GetOrderWhatnotShipmentResponseShipmentFromJSON(json: any): GetOrderWhatnotShipmentResponseShipment {
	return GetOrderWhatnotShipmentResponseShipmentFromJSONTyped(json, false);
}
export function GetOrderWhatnotShipmentResponseShipmentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderWhatnotShipmentResponseShipment {
	if (json == null) return json;
	return {
		'shipmentId': json['shipmentId'],
		'status': json['status'] ?? undefined,
		'labelUrl': json['labelUrl'] ?? undefined,
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'trackingUrl': json['trackingUrl'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'service': json['service'] ?? undefined,
		'canGenerateLabel': json['canGenerateLabel'],
		'requiresFlatRateBoxSelection': json['requiresFlatRateBoxSelection'],
		'weightOz': json['weightOz'] ?? undefined,
		'dimensionsIn': !exists(json, 'dimensionsIn') ? undefined : GetOrderWhatnotShipmentResponseShipmentDimensionsInFromJSON(json['dimensionsIn']),
	};
}
export function GetOrderWhatnotShipmentResponseShipmentToJSON(value?: GetOrderWhatnotShipmentResponseShipment | null): any {
	if (value == null) return value;
	return {
		'shipmentId': value.shipmentId,
		'status': value.status,
		'labelUrl': value.labelUrl,
		'trackingNumber': value.trackingNumber,
		'trackingUrl': value.trackingUrl,
		'carrier': value.carrier,
		'service': value.service,
		'canGenerateLabel': value.canGenerateLabel,
		'requiresFlatRateBoxSelection': value.requiresFlatRateBoxSelection,
		'weightOz': value.weightOz,
		'dimensionsIn': GetOrderWhatnotShipmentResponseShipmentDimensionsInToJSON(value.dimensionsIn),
	};
}
