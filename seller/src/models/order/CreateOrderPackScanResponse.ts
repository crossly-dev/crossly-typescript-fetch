import { exists, mapValues } from '../../runtime.ts';
import {
  CreateOrderPackScanResponseOneOf1Expected,
  CreateOrderPackScanResponseOneOf1ExpectedFromJSON,
  CreateOrderPackScanResponseOneOf1ExpectedFromJSONTyped,
  CreateOrderPackScanResponseOneOf1ExpectedToJSON,
} from './CreateOrderPackScanResponseOneOf1Expected.ts';
import {
  CreateOrderPackScanResponseOneOfUnit,
  CreateOrderPackScanResponseOneOfUnitFromJSON,
  CreateOrderPackScanResponseOneOfUnitFromJSONTyped,
  CreateOrderPackScanResponseOneOfUnitToJSON,
} from './CreateOrderPackScanResponseOneOfUnit.ts';

export interface CreateOrderPackScanResponse {
  ok: boolean;
  orderId: string;
  matchedBy?: CreateOrderPackScanResponseMatchedByEnum;
  title?: string;
  expectedQuantity?: number;
  unit?: CreateOrderPackScanResponseOneOfUnit | null;
  /**
   * wrong_item         the scan is another item (a SKU, or a unit of another item)
   * no_item            the order has no inventory item to check against
   * unit_unavailable   the unit is already on another order, or not available (sold, reserved, returned)
   * order_complete     the order already has every unit it needs
   */
  reason?: CreateOrderPackScanResponseReasonEnum;
  expected?: CreateOrderPackScanResponseOneOf1Expected | null;
}

export enum CreateOrderPackScanResponseMatchedByEnum {
  Sku = 'sku',
  CustomLabel = 'custom_label',
  Passport = 'passport',
  ItemId = 'item_id',
  Serial = 'serial'
}/**
*/
export enum CreateOrderPackScanResponseReasonEnum {
  WrongItem = 'wrong_item',
  NoItem = 'no_item',
  UnitUnavailable = 'unit_unavailable',
  OrderComplete = 'order_complete'
}

export function CreateOrderPackScanResponseFromJSON(json: any): CreateOrderPackScanResponse {
  return CreateOrderPackScanResponseFromJSONTyped(json, false);
}

export function CreateOrderPackScanResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderPackScanResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'ok': json['ok'],
    'orderId': json['orderId'],
    'matchedBy': !exists(json, 'matchedBy') ? undefined : json['matchedBy'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'expectedQuantity': !exists(json, 'expectedQuantity') ? undefined : json['expectedQuantity'],
    'unit': !exists(json, 'unit') ? undefined : CreateOrderPackScanResponseOneOfUnitFromJSON(json['unit']),
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'expected': !exists(json, 'expected') ? undefined : CreateOrderPackScanResponseOneOf1ExpectedFromJSON(json['expected']),
  };
}

export function CreateOrderPackScanResponseToJSON(value?: CreateOrderPackScanResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'ok': value.ok,
    'orderId': value.orderId,
    'matchedBy': value.matchedBy,
    'title': value.title,
    'expectedQuantity': value.expectedQuantity,
    'unit': CreateOrderPackScanResponseOneOfUnitToJSON(value.unit),
    'reason': value.reason,
    'expected': CreateOrderPackScanResponseOneOf1ExpectedToJSON(value.expected),
  };
}

