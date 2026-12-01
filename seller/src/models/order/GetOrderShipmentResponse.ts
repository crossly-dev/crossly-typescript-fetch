import { exists, mapValues } from '../../runtime.ts';
import {
  GetOrderShipmentResponseData,
  GetOrderShipmentResponseDataFromJSON,
  GetOrderShipmentResponseDataFromJSONTyped,
  GetOrderShipmentResponseDataToJSON,
} from './GetOrderShipmentResponseData.ts';

export interface GetOrderShipmentResponse {
  data: Array<GetOrderShipmentResponseData>;
  totalLabelCostCents: number;
}

export function GetOrderShipmentResponseFromJSON(json: any): GetOrderShipmentResponse {
  return GetOrderShipmentResponseFromJSONTyped(json, false);
}

export function GetOrderShipmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderShipmentResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ((json['data'] as Array<any>).map(GetOrderShipmentResponseDataFromJSON)),
    'totalLabelCostCents': json['totalLabelCostCents'],
  };
}

export function GetOrderShipmentResponseToJSON(value?: GetOrderShipmentResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ((value.data as Array<any>).map(GetOrderShipmentResponseDataToJSON)),
    'totalLabelCostCents': value.totalLabelCostCents,
  };
}

