import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderBulkReprintLabelRequest {
  orderIds: Array<string>;
  size?: CreateOrderBulkReprintLabelRequestSizeEnum;
  flip?: boolean;
}

export enum CreateOrderBulkReprintLabelRequestSizeEnum {
  _4x6 = '4x6',
  Letter = 'letter',
  A4 = 'a4',
  Native = 'native'
}

export function CreateOrderBulkReprintLabelRequestFromJSON(json: any): CreateOrderBulkReprintLabelRequest {
  return CreateOrderBulkReprintLabelRequestFromJSONTyped(json, false);
}

export function CreateOrderBulkReprintLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderBulkReprintLabelRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'orderIds': json['orderIds'],
    'size': !exists(json, 'size') ? undefined : json['size'],
    'flip': !exists(json, 'flip') ? undefined : json['flip'],
  };
}

export function CreateOrderBulkReprintLabelRequestToJSON(value?: CreateOrderBulkReprintLabelRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'orderIds': value.orderIds,
    'size': value.size,
    'flip': value.flip,
  };
}

