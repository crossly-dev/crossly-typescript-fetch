import { exists, mapValues } from '../../runtime.ts';
import {
  CreateGamePackBreakPickResponseDataCoupon,
  CreateGamePackBreakPickResponseDataCouponFromJSON,
  CreateGamePackBreakPickResponseDataCouponFromJSONTyped,
  CreateGamePackBreakPickResponseDataCouponToJSON,
} from './CreateGamePackBreakPickResponseDataCoupon.ts';
import {
  CreateGamePackBreakPickResponseDataPulls,
  CreateGamePackBreakPickResponseDataPullsFromJSON,
  CreateGamePackBreakPickResponseDataPullsFromJSONTyped,
  CreateGamePackBreakPickResponseDataPullsToJSON,
} from './CreateGamePackBreakPickResponseDataPulls.ts';

export interface CreateGamePackBreakPickResponseData {
  id: string;
  picked: number;
  won: boolean;
  pulls: Array<CreateGamePackBreakPickResponseDataPulls>;
  coupon?: CreateGamePackBreakPickResponseDataCoupon | null;
}

export function CreateGamePackBreakPickResponseDataFromJSON(json: any): CreateGamePackBreakPickResponseData {
  return CreateGamePackBreakPickResponseDataFromJSONTyped(json, false);
}

export function CreateGamePackBreakPickResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGamePackBreakPickResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'picked': json['picked'],
    'won': json['won'],
    'pulls': ((json['pulls'] as Array<any>).map(CreateGamePackBreakPickResponseDataPullsFromJSON)),
    'coupon': !exists(json, 'coupon') ? undefined : CreateGamePackBreakPickResponseDataCouponFromJSON(json['coupon']),
  };
}

export function CreateGamePackBreakPickResponseDataToJSON(value?: CreateGamePackBreakPickResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'picked': value.picked,
    'won': value.won,
    'pulls': ((value.pulls as Array<any>).map(CreateGamePackBreakPickResponseDataPullsToJSON)),
    'coupon': CreateGamePackBreakPickResponseDataCouponToJSON(value.coupon),
  };
}

