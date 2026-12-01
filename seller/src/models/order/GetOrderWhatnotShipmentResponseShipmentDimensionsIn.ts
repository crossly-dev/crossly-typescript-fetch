import { exists, mapValues } from '../../runtime.ts';
export interface GetOrderWhatnotShipmentResponseShipmentDimensionsIn {
  length: number;
  width: number;
  height: number;
}

export function GetOrderWhatnotShipmentResponseShipmentDimensionsInFromJSON(json: any): GetOrderWhatnotShipmentResponseShipmentDimensionsIn {
  return GetOrderWhatnotShipmentResponseShipmentDimensionsInFromJSONTyped(json, false);
}

export function GetOrderWhatnotShipmentResponseShipmentDimensionsInFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderWhatnotShipmentResponseShipmentDimensionsIn {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'length': json['length'],
    'width': json['width'],
    'height': json['height'],
  };
}

export function GetOrderWhatnotShipmentResponseShipmentDimensionsInToJSON(value?: GetOrderWhatnotShipmentResponseShipmentDimensionsIn | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'length': value.length,
    'width': value.width,
    'height': value.height,
  };
}

