import { exists, mapValues } from '../../runtime.ts';
import {
  MinQtyPriceCents,
  MinQtyPriceCentsFromJSON,
  MinQtyPriceCentsFromJSONTyped,
  MinQtyPriceCentsToJSON,
} from '../common/MinQtyPriceCents.ts';

export interface CreateBrandingDropRestockRunRequest {
  tiers: Array<MinQtyPriceCents>;
  /**
   * One of the drop's platform listings (uuid). Default: the drop's first listing.
   */
  platformListingId?: string | null;
  title?: string | null;
  description?: string | null;
  goalQty?: number | null;
  minQtyToProceed?: number;
  perBuyerMax?: number;
  days?: number;
  paymentMode?: CreateBrandingDropRestockRunRequestPaymentModeEnum;
  /**
   * How long the drop's entrants have it to themselves.
   */
  priorityHours?: number;
  shareCopy?: string | null;
}

export enum CreateBrandingDropRestockRunRequestPaymentModeEnum {
  Authorize = 'authorize',
  PayRefund = 'pay_refund'
}

export function CreateBrandingDropRestockRunRequestFromJSON(json: any): CreateBrandingDropRestockRunRequest {
  return CreateBrandingDropRestockRunRequestFromJSONTyped(json, false);
}

export function CreateBrandingDropRestockRunRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropRestockRunRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tiers': ((json['tiers'] as Array<any>).map(MinQtyPriceCentsFromJSON)),
    'platformListingId': !exists(json, 'platformListingId') ? undefined : json['platformListingId'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'goalQty': !exists(json, 'goalQty') ? undefined : json['goalQty'],
    'minQtyToProceed': !exists(json, 'minQtyToProceed') ? undefined : json['minQtyToProceed'],
    'perBuyerMax': !exists(json, 'perBuyerMax') ? undefined : json['perBuyerMax'],
    'days': !exists(json, 'days') ? undefined : json['days'],
    'paymentMode': !exists(json, 'paymentMode') ? undefined : json['paymentMode'],
    'priorityHours': !exists(json, 'priorityHours') ? undefined : json['priorityHours'],
    'shareCopy': !exists(json, 'shareCopy') ? undefined : json['shareCopy'],
  };
}

export function CreateBrandingDropRestockRunRequestToJSON(value?: CreateBrandingDropRestockRunRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tiers': ((value.tiers as Array<any>).map(MinQtyPriceCentsToJSON)),
    'platformListingId': value.platformListingId,
    'title': value.title,
    'description': value.description,
    'goalQty': value.goalQty,
    'minQtyToProceed': value.minQtyToProceed,
    'perBuyerMax': value.perBuyerMax,
    'days': value.days,
    'paymentMode': value.paymentMode,
    'priorityHours': value.priorityHours,
    'shareCopy': value.shareCopy,
  };
}

