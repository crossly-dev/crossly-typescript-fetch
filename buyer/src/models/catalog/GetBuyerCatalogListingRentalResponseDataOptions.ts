import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerCatalogListingRentalQuoteResponseDataBuyout,
  CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSON,
  CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSONTyped,
  CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutToJSON,
} from './CreateBuyerCatalogListingRentalQuoteResponseDataBuyout.ts';
import {
  GetBuyerCatalogListingRentalResponseDataBooked,
  GetBuyerCatalogListingRentalResponseDataBookedFromJSON,
  GetBuyerCatalogListingRentalResponseDataBookedFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataBookedToJSON,
} from './GetBuyerCatalogListingRentalResponseDataBooked.ts';
import {
  GetBuyerCatalogListingRentalResponseDataOptionsCancellation,
  GetBuyerCatalogListingRentalResponseDataOptionsCancellationFromJSON,
  GetBuyerCatalogListingRentalResponseDataOptionsCancellationFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataOptionsCancellationToJSON,
} from './GetBuyerCatalogListingRentalResponseDataOptionsCancellation.ts';
import {
  GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiver,
  GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiverFromJSON,
  GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiverFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiverToJSON,
} from './GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiver.ts';
import {
  GetBuyerCatalogListingRentalResponseDataOptionsDeposit,
  GetBuyerCatalogListingRentalResponseDataOptionsDepositFromJSON,
  GetBuyerCatalogListingRentalResponseDataOptionsDepositFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataOptionsDepositToJSON,
} from './GetBuyerCatalogListingRentalResponseDataOptionsDeposit.ts';
import {
  GetBuyerCatalogListingRentalResponseDataOptionsExtensions,
  GetBuyerCatalogListingRentalResponseDataOptionsExtensionsFromJSON,
  GetBuyerCatalogListingRentalResponseDataOptionsExtensionsFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataOptionsExtensionsToJSON,
} from './GetBuyerCatalogListingRentalResponseDataOptionsExtensions.ts';
import {
  GetBuyerCatalogListingRentalResponseDataOptionsLastMinute,
  GetBuyerCatalogListingRentalResponseDataOptionsLastMinuteFromJSON,
  GetBuyerCatalogListingRentalResponseDataOptionsLastMinuteFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataOptionsLastMinuteToJSON,
} from './GetBuyerCatalogListingRentalResponseDataOptionsLastMinute.ts';
import {
  GetBuyerCatalogListingRentalResponseDataOptionsLateEscalation,
  GetBuyerCatalogListingRentalResponseDataOptionsLateEscalationFromJSON,
  GetBuyerCatalogListingRentalResponseDataOptionsLateEscalationFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataOptionsLateEscalationToJSON,
} from './GetBuyerCatalogListingRentalResponseDataOptionsLateEscalation.ts';
import {
  GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscounts,
  GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscountsFromJSON,
  GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscountsFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscountsToJSON,
} from './GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscounts.ts';
import {
  GetBuyerCatalogListingRentalResponseDataOptionsPhotosBack,
  GetBuyerCatalogListingRentalResponseDataOptionsPhotosBackFromJSON,
  GetBuyerCatalogListingRentalResponseDataOptionsPhotosBackFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataOptionsPhotosBackToJSON,
} from './GetBuyerCatalogListingRentalResponseDataOptionsPhotosBack.ts';
import {
  GetBuyerCatalogListingRentalResponseDataOptionsPhotosOut,
  GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutFromJSON,
  GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutToJSON,
} from './GetBuyerCatalogListingRentalResponseDataOptionsPhotosOut.ts';
import {
  GetBuyerCatalogListingRentalResponseDataOptionsPickup,
  GetBuyerCatalogListingRentalResponseDataOptionsPickupFromJSON,
  GetBuyerCatalogListingRentalResponseDataOptionsPickupFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataOptionsPickupToJSON,
} from './GetBuyerCatalogListingRentalResponseDataOptionsPickup.ts';
import {
  GetBuyerCatalogListingRentalResponseDataOptionsSeasonal,
  GetBuyerCatalogListingRentalResponseDataOptionsSeasonalFromJSON,
  GetBuyerCatalogListingRentalResponseDataOptionsSeasonalFromJSONTyped,
  GetBuyerCatalogListingRentalResponseDataOptionsSeasonalToJSON,
} from './GetBuyerCatalogListingRentalResponseDataOptionsSeasonal.ts';

export interface GetBuyerCatalogListingRentalResponseDataOptions {
  tierOnly: boolean;
  ratingRequired?: number | null;
  mode: GetBuyerCatalogListingRentalResponseDataOptionsModeEnum;
  dailyCents: number;
  weeklyCents?: number | null;
  monthlyCents?: number | null;
  /**
   * A Friday–Sunday (or Saturday–Sunday) booking of up to 3 days, when it's cheaper than the day rate.
   */
  weekendCents?: number | null;
  minDays: number;
  maxDays: number;
  /**
   * Long-rental discounts: the best tier whose minDays ≤ the booking's length applies.
   */
  lengthDiscounts: Array<GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscounts>;
  /**
   * Seasonal / peak pricing: days inside a range are priced up (+bps) or down (−bps).
   */
  seasonal: Array<GetBuyerCatalogListingRentalResponseDataOptionsSeasonal>;
  lastMinute?: GetBuyerCatalogListingRentalResponseDataOptionsLastMinute | null;
  /**
   * Unused days when it comes back early: none, half of them, or all of them.
   */
  earlyReturn: GetBuyerCatalogListingRentalResponseDataOptionsEarlyReturnEnum;
  deposit: GetBuyerCatalogListingRentalResponseDataOptionsDeposit;
  /**
   * Waive it for renters who have returned a rental cleanly before.
   */
  depositWaiveRepeatRenters: boolean;
  damageWaiver: GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiver;
  cleaningFeeCents: number;
  lateFeePerDayCents: number;
  lateGraceHours: number;
  /**
   * What a never-returned item costs; null = the listing price.
   */
  lostItemCents?: number | null;
  /**
   * Units that can be out at once.
   */
  quantity: number;
  bufferBeforeDays: number;
  bufferAfterDays: number;
  blackouts: Array<GetBuyerCatalogListingRentalResponseDataBooked>;
  /**
   * Minimum days between booking and start (it has to reach the renter).
   */
  leadDays: number;
  /**
   * How far ahead a start may be booked.
   */
  advanceDays: number;
  /**
   * Allowed start weekdays (0 = Sunday … 6 = Saturday); empty = any day.
   */
  startDays: Array<number>;
  /**
   * Ship both ways (Crossly buys both labels).
   */
  shipping: boolean;
  pickup: GetBuyerCatalogListingRentalResponseDataOptionsPickup;
  shippingPaidBy: GetBuyerCatalogListingRentalResponseDataOptionsShippingPaidByEnum;
  /**
   * Insure both legs (the label's declared value is the deposit).
   */
  insurance: boolean;
  newRenterMaxConcurrent: number;
  approval: GetBuyerCatalogListingRentalResponseDataOptionsApprovalEnum;
  photosOut: GetBuyerCatalogListingRentalResponseDataOptionsPhotosOut;
  photosArrival: boolean;
  photosReturn: boolean;
  photosBack: GetBuyerCatalogListingRentalResponseDataOptionsPhotosBack;
  /**
   * A checklist the seller ticks at inspection (e.g. "lens cap", "strap").
   */
  checklist: Array<string>;
  extensions: GetBuyerCatalogListingRentalResponseDataOptionsExtensions;
  buyout: CreateBuyerCatalogListingRentalQuoteResponseDataBuyout;
  cancellation: GetBuyerCatalogListingRentalResponseDataOptionsCancellation;
  lateEscalation: Array<GetBuyerCatalogListingRentalResponseDataOptionsLateEscalation>;
  returnPolicy?: string | null;
}

export enum GetBuyerCatalogListingRentalResponseDataOptionsModeEnum {
  RentOnly = 'rent_only',
  SaleAndRent = 'sale_and_rent'
}/**
*/
export enum GetBuyerCatalogListingRentalResponseDataOptionsEarlyReturnEnum {
  Full = 'full',
  Partial = 'partial',
  None = 'none'
}/**
*/
export enum GetBuyerCatalogListingRentalResponseDataOptionsShippingPaidByEnum {
  Seller = 'seller',
  Renter = 'renter'
}/**
*/
export enum GetBuyerCatalogListingRentalResponseDataOptionsApprovalEnum {
  Instant = 'instant',
  Approval = 'approval'
}

export function GetBuyerCatalogListingRentalResponseDataOptionsFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptions {
  return GetBuyerCatalogListingRentalResponseDataOptionsFromJSONTyped(json, false);
}

export function GetBuyerCatalogListingRentalResponseDataOptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tierOnly': json['tierOnly'],
    'ratingRequired': !exists(json, 'ratingRequired') ? undefined : json['ratingRequired'],
    'mode': json['mode'],
    'dailyCents': json['dailyCents'],
    'weeklyCents': !exists(json, 'weeklyCents') ? undefined : json['weeklyCents'],
    'monthlyCents': !exists(json, 'monthlyCents') ? undefined : json['monthlyCents'],
    'weekendCents': !exists(json, 'weekendCents') ? undefined : json['weekendCents'],
    'minDays': json['minDays'],
    'maxDays': json['maxDays'],
    'lengthDiscounts': ((json['lengthDiscounts'] as Array<any>).map(GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscountsFromJSON)),
    'seasonal': ((json['seasonal'] as Array<any>).map(GetBuyerCatalogListingRentalResponseDataOptionsSeasonalFromJSON)),
    'lastMinute': !exists(json, 'lastMinute') ? undefined : GetBuyerCatalogListingRentalResponseDataOptionsLastMinuteFromJSON(json['lastMinute']),
    'earlyReturn': json['earlyReturn'],
    'deposit': GetBuyerCatalogListingRentalResponseDataOptionsDepositFromJSON(json['deposit']),
    'depositWaiveRepeatRenters': json['depositWaiveRepeatRenters'],
    'damageWaiver': GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiverFromJSON(json['damageWaiver']),
    'cleaningFeeCents': json['cleaningFeeCents'],
    'lateFeePerDayCents': json['lateFeePerDayCents'],
    'lateGraceHours': json['lateGraceHours'],
    'lostItemCents': !exists(json, 'lostItemCents') ? undefined : json['lostItemCents'],
    'quantity': json['quantity'],
    'bufferBeforeDays': json['bufferBeforeDays'],
    'bufferAfterDays': json['bufferAfterDays'],
    'blackouts': ((json['blackouts'] as Array<any>).map(GetBuyerCatalogListingRentalResponseDataBookedFromJSON)),
    'leadDays': json['leadDays'],
    'advanceDays': json['advanceDays'],
    'startDays': json['startDays'],
    'shipping': json['shipping'],
    'pickup': GetBuyerCatalogListingRentalResponseDataOptionsPickupFromJSON(json['pickup']),
    'shippingPaidBy': json['shippingPaidBy'],
    'insurance': json['insurance'],
    'newRenterMaxConcurrent': json['newRenterMaxConcurrent'],
    'approval': json['approval'],
    'photosOut': GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutFromJSON(json['photosOut']),
    'photosArrival': json['photosArrival'],
    'photosReturn': json['photosReturn'],
    'photosBack': GetBuyerCatalogListingRentalResponseDataOptionsPhotosBackFromJSON(json['photosBack']),
    'checklist': json['checklist'],
    'extensions': GetBuyerCatalogListingRentalResponseDataOptionsExtensionsFromJSON(json['extensions']),
    'buyout': CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSON(json['buyout']),
    'cancellation': GetBuyerCatalogListingRentalResponseDataOptionsCancellationFromJSON(json['cancellation']),
    'lateEscalation': ((json['lateEscalation'] as Array<any>).map(GetBuyerCatalogListingRentalResponseDataOptionsLateEscalationFromJSON)),
    'returnPolicy': !exists(json, 'returnPolicy') ? undefined : json['returnPolicy'],
  };
}

export function GetBuyerCatalogListingRentalResponseDataOptionsToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tierOnly': value.tierOnly,
    'ratingRequired': value.ratingRequired,
    'mode': value.mode,
    'dailyCents': value.dailyCents,
    'weeklyCents': value.weeklyCents,
    'monthlyCents': value.monthlyCents,
    'weekendCents': value.weekendCents,
    'minDays': value.minDays,
    'maxDays': value.maxDays,
    'lengthDiscounts': ((value.lengthDiscounts as Array<any>).map(GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscountsToJSON)),
    'seasonal': ((value.seasonal as Array<any>).map(GetBuyerCatalogListingRentalResponseDataOptionsSeasonalToJSON)),
    'lastMinute': GetBuyerCatalogListingRentalResponseDataOptionsLastMinuteToJSON(value.lastMinute),
    'earlyReturn': value.earlyReturn,
    'deposit': GetBuyerCatalogListingRentalResponseDataOptionsDepositToJSON(value.deposit),
    'depositWaiveRepeatRenters': value.depositWaiveRepeatRenters,
    'damageWaiver': GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiverToJSON(value.damageWaiver),
    'cleaningFeeCents': value.cleaningFeeCents,
    'lateFeePerDayCents': value.lateFeePerDayCents,
    'lateGraceHours': value.lateGraceHours,
    'lostItemCents': value.lostItemCents,
    'quantity': value.quantity,
    'bufferBeforeDays': value.bufferBeforeDays,
    'bufferAfterDays': value.bufferAfterDays,
    'blackouts': ((value.blackouts as Array<any>).map(GetBuyerCatalogListingRentalResponseDataBookedToJSON)),
    'leadDays': value.leadDays,
    'advanceDays': value.advanceDays,
    'startDays': value.startDays,
    'shipping': value.shipping,
    'pickup': GetBuyerCatalogListingRentalResponseDataOptionsPickupToJSON(value.pickup),
    'shippingPaidBy': value.shippingPaidBy,
    'insurance': value.insurance,
    'newRenterMaxConcurrent': value.newRenterMaxConcurrent,
    'approval': value.approval,
    'photosOut': GetBuyerCatalogListingRentalResponseDataOptionsPhotosOutToJSON(value.photosOut),
    'photosArrival': value.photosArrival,
    'photosReturn': value.photosReturn,
    'photosBack': GetBuyerCatalogListingRentalResponseDataOptionsPhotosBackToJSON(value.photosBack),
    'checklist': value.checklist,
    'extensions': GetBuyerCatalogListingRentalResponseDataOptionsExtensionsToJSON(value.extensions),
    'buyout': CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutToJSON(value.buyout),
    'cancellation': GetBuyerCatalogListingRentalResponseDataOptionsCancellationToJSON(value.cancellation),
    'lateEscalation': ((value.lateEscalation as Array<any>).map(GetBuyerCatalogListingRentalResponseDataOptionsLateEscalationToJSON)),
    'returnPolicy': value.returnPolicy,
  };
}

