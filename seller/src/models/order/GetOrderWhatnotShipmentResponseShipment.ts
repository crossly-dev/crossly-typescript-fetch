import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderWhatnotShipmentResponseShipmentDimensionsIn,
  GetOrderWhatnotShipmentResponseShipmentDimensionsInFromJSON,
  GetOrderWhatnotShipmentResponseShipmentDimensionsInFromJSONTyped,
  GetOrderWhatnotShipmentResponseShipmentDimensionsInToJSON,
} from './GetOrderWhatnotShipmentResponseShipmentDimensionsIn.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shipmentId': json['shipmentId'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'labelUrl': !exists(json, 'labelUrl') ? undefined : json['labelUrl'],
    'trackingNumber': !exists(json, 'trackingNumber') ? undefined : json['trackingNumber'],
    'trackingUrl': !exists(json, 'trackingUrl') ? undefined : json['trackingUrl'],
    'carrier': !exists(json, 'carrier') ? undefined : json['carrier'],
    'service': !exists(json, 'service') ? undefined : json['service'],
    'canGenerateLabel': json['canGenerateLabel'],
    'requiresFlatRateBoxSelection': json['requiresFlatRateBoxSelection'],
    'weightOz': !exists(json, 'weightOz') ? undefined : json['weightOz'],
    'dimensionsIn': !exists(json, 'dimensionsIn') ? undefined : GetOrderWhatnotShipmentResponseShipmentDimensionsInFromJSON(json['dimensionsIn']),
  };
}

export function GetOrderWhatnotShipmentResponseShipmentToJSON(value?: GetOrderWhatnotShipmentResponseShipment | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

