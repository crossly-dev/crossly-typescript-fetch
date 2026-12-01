import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderPickupResponseData {
  id: string;
  createdAt: Date;
  userId: string;
  status: string;
  carrier: string;
  confirmation?: string | null;
  instructions?: string | null;
  orderIds: Array<string>;
  minTime: string;
  maxTime: string;
  shippoPickupId: string;
  pickupDate: string;
  confirmedStart?: Date | null;
  confirmedEnd?: Date | null;
  warnings: Array<string>;
}

export function CreateOrderPickupResponseDataFromJSON(json: any): CreateOrderPickupResponseData {
  return CreateOrderPickupResponseDataFromJSONTyped(json, false);
}

export function CreateOrderPickupResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPickupResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'status': json['status'],
    'carrier': json['carrier'],
    'confirmation': !exists(json, 'confirmation') ? undefined : json['confirmation'],
    'instructions': !exists(json, 'instructions') ? undefined : json['instructions'],
    'orderIds': json['orderIds'],
    'minTime': json['minTime'],
    'maxTime': json['maxTime'],
    'shippoPickupId': json['shippoPickupId'],
    'pickupDate': json['pickupDate'],
    'confirmedStart': !exists(json, 'confirmedStart') ? undefined : (json['confirmedStart'] === null ? null : new Date(json['confirmedStart'])),
    'confirmedEnd': !exists(json, 'confirmedEnd') ? undefined : (json['confirmedEnd'] === null ? null : new Date(json['confirmedEnd'])),
    'warnings': json['warnings'],
  };
}

export function CreateOrderPickupResponseDataToJSON(value?: CreateOrderPickupResponseData | null): any {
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
    'status': value.status,
    'carrier': value.carrier,
    'confirmation': value.confirmation,
    'instructions': value.instructions,
    'orderIds': value.orderIds,
    'minTime': value.minTime,
    'maxTime': value.maxTime,
    'shippoPickupId': value.shippoPickupId,
    'pickupDate': value.pickupDate,
    'confirmedStart': value.confirmedStart === undefined ? undefined : (value.confirmedStart === null ? null : value.confirmedStart.toISOString()),
    'confirmedEnd': value.confirmedEnd === undefined ? undefined : (value.confirmedEnd === null ? null : value.confirmedEnd.toISOString()),
    'warnings': value.warnings,
  };
}

