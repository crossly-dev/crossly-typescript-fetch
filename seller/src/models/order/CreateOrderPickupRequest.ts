import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderPickupRequestAddress,
  CreateOrderPickupRequestAddressFromJSON,
  CreateOrderPickupRequestAddressFromJSONTyped,
  CreateOrderPickupRequestAddressToJSON,
} from './CreateOrderPickupRequestAddress.ts';

export interface CreateOrderPickupRequest {
  orderIds: Array<string>;
  date: string;
  minTime: string;
  maxTime: string;
  address?: CreateOrderPickupRequestAddress;
  instructions?: string;
}

export function CreateOrderPickupRequestFromJSON(json: any): CreateOrderPickupRequest {
  return CreateOrderPickupRequestFromJSONTyped(json, false);
}

export function CreateOrderPickupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderIds': json['orderIds'],
    'date': json['date'],
    'minTime': json['minTime'],
    'maxTime': json['maxTime'],
    'address': !exists(json, 'address') ? undefined : CreateOrderPickupRequestAddressFromJSON(json['address']),
    'instructions': !exists(json, 'instructions') ? undefined : json['instructions'],
  };
}

export function CreateOrderPickupRequestToJSON(value?: CreateOrderPickupRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderIds': value.orderIds,
    'date': value.date,
    'minTime': value.minTime,
    'maxTime': value.maxTime,
    'address': CreateOrderPickupRequestAddressToJSON(value.address),
    'instructions': value.instructions,
  };
}

