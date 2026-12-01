import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderWhatnotShipmentResponseShipment,
  GetOrderWhatnotShipmentResponseShipmentFromJSON,
  GetOrderWhatnotShipmentResponseShipmentFromJSONTyped,
  GetOrderWhatnotShipmentResponseShipmentToJSON,
} from './GetOrderWhatnotShipmentResponseShipment.ts';

export interface GetOrderWhatnotShipmentResponse {
  shipment: GetOrderWhatnotShipmentResponseShipment;
  recorded: boolean;
}

export function GetOrderWhatnotShipmentResponseFromJSON(json: any): GetOrderWhatnotShipmentResponse {
  return GetOrderWhatnotShipmentResponseFromJSONTyped(json, false);
}

export function GetOrderWhatnotShipmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderWhatnotShipmentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shipment': GetOrderWhatnotShipmentResponseShipmentFromJSON(json['shipment']),
    'recorded': json['recorded'],
  };
}

export function GetOrderWhatnotShipmentResponseToJSON(value?: GetOrderWhatnotShipmentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shipment': GetOrderWhatnotShipmentResponseShipmentToJSON(value.shipment),
    'recorded': value.recorded,
  };
}

