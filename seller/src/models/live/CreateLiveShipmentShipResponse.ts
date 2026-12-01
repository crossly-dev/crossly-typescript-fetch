import { exists, mapValues } from '../../runtime.ts';
import {
  ListLiveShipmentsItem,
  ListLiveShipmentsItemFromJSON,
  ListLiveShipmentsItemFromJSONTyped,
  ListLiveShipmentsItemToJSON,
} from './ListLiveShipmentsItem.ts';

export interface CreateLiveShipmentShipResponse {
  data: ListLiveShipmentsItem;
}

export function CreateLiveShipmentShipResponseFromJSON(json: any): CreateLiveShipmentShipResponse {
  return CreateLiveShipmentShipResponseFromJSONTyped(json, false);
}

export function CreateLiveShipmentShipResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveShipmentShipResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListLiveShipmentsItemFromJSON(json['data']),
  };
}

export function CreateLiveShipmentShipResponseToJSON(value?: CreateLiveShipmentShipResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListLiveShipmentsItemToJSON(value.data),
  };
}

