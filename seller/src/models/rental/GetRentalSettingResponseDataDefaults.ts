import { exists, mapValues } from '../../runtime.ts';
import {
  GetRentalSettingResponseDataDefaultsBuyout,
  GetRentalSettingResponseDataDefaultsBuyoutFromJSON,
  GetRentalSettingResponseDataDefaultsBuyoutFromJSONTyped,
  GetRentalSettingResponseDataDefaultsBuyoutToJSON,
} from './GetRentalSettingResponseDataDefaultsBuyout.ts';
import {
  GetRentalSettingResponseDataDefaultsCancellation,
  GetRentalSettingResponseDataDefaultsCancellationFromJSON,
  GetRentalSettingResponseDataDefaultsCancellationFromJSONTyped,
  GetRentalSettingResponseDataDefaultsCancellationToJSON,
} from './GetRentalSettingResponseDataDefaultsCancellation.ts';
import {
  GetRentalSettingResponseDataDefaultsDamageWaiver,
  GetRentalSettingResponseDataDefaultsDamageWaiverFromJSON,
  GetRentalSettingResponseDataDefaultsDamageWaiverFromJSONTyped,
  GetRentalSettingResponseDataDefaultsDamageWaiverToJSON,
} from './GetRentalSettingResponseDataDefaultsDamageWaiver.ts';
import {
  GetRentalSettingResponseDataDefaultsDeposit,
  GetRentalSettingResponseDataDefaultsDepositFromJSON,
  GetRentalSettingResponseDataDefaultsDepositFromJSONTyped,
  GetRentalSettingResponseDataDefaultsDepositToJSON,
} from './GetRentalSettingResponseDataDefaultsDeposit.ts';
import {
  GetRentalSettingResponseDataDefaultsExtensions,
  GetRentalSettingResponseDataDefaultsExtensionsFromJSON,
  GetRentalSettingResponseDataDefaultsExtensionsFromJSONTyped,
  GetRentalSettingResponseDataDefaultsExtensionsToJSON,
} from './GetRentalSettingResponseDataDefaultsExtensions.ts';
import {
  GetRentalSettingResponseDataDefaultsLastMinute,
  GetRentalSettingResponseDataDefaultsLastMinuteFromJSON,
  GetRentalSettingResponseDataDefaultsLastMinuteFromJSONTyped,
  GetRentalSettingResponseDataDefaultsLastMinuteToJSON,
} from './GetRentalSettingResponseDataDefaultsLastMinute.ts';
import {
  GetRentalSettingResponseDataDefaultsLateEscalation,
  GetRentalSettingResponseDataDefaultsLateEscalationFromJSON,
  GetRentalSettingResponseDataDefaultsLateEscalationFromJSONTyped,
  GetRentalSettingResponseDataDefaultsLateEscalationToJSON,
} from './GetRentalSettingResponseDataDefaultsLateEscalation.ts';
import {
  GetRentalSettingResponseDataDefaultsLengthDiscounts,
  GetRentalSettingResponseDataDefaultsLengthDiscountsFromJSON,
  GetRentalSettingResponseDataDefaultsLengthDiscountsFromJSONTyped,
  GetRentalSettingResponseDataDefaultsLengthDiscountsToJSON,
} from './GetRentalSettingResponseDataDefaultsLengthDiscounts.ts';
import {
  GetRentalSettingResponseDataDefaultsPhotosBack,
  GetRentalSettingResponseDataDefaultsPhotosBackFromJSON,
  GetRentalSettingResponseDataDefaultsPhotosBackFromJSONTyped,
  GetRentalSettingResponseDataDefaultsPhotosBackToJSON,
} from './GetRentalSettingResponseDataDefaultsPhotosBack.ts';
import {
  GetRentalSettingResponseDataDefaultsPhotosOut,
  GetRentalSettingResponseDataDefaultsPhotosOutFromJSON,
  GetRentalSettingResponseDataDefaultsPhotosOutFromJSONTyped,
  GetRentalSettingResponseDataDefaultsPhotosOutToJSON,
} from './GetRentalSettingResponseDataDefaultsPhotosOut.ts';
import {
  GetRentalSettingResponseDataDefaultsPickup,
  GetRentalSettingResponseDataDefaultsPickupFromJSON,
  GetRentalSettingResponseDataDefaultsPickupFromJSONTyped,
  GetRentalSettingResponseDataDefaultsPickupToJSON,
} from './GetRentalSettingResponseDataDefaultsPickup.ts';
import {
  GetRentalSettingResponseDataDefaultsSeasonal,
  GetRentalSettingResponseDataDefaultsSeasonalFromJSON,
  GetRentalSettingResponseDataDefaultsSeasonalFromJSONTyped,
  GetRentalSettingResponseDataDefaultsSeasonalToJSON,
} from './GetRentalSettingResponseDataDefaultsSeasonal.ts';
import {
  StartEnd,
  StartEndFromJSON,
  StartEndFromJSONTyped,
  StartEndToJSON,
} from '../common/StartEnd.ts';

export interface GetRentalSettingResponseDataDefaults {
  mode?: GetRentalSettingResponseDataDefaultsModeEnum;
  dailyCents?: number | null;
  weeklyCents?: number | null;
  monthlyCents?: number | null;
  /**
   * A Friday–Sunday (or Saturday–Sunday) booking of up to 3 days, when it's cheaper than the day rate.
   */
  weekendCents?: number | null;
  minDays?: number | null;
  maxDays?: number | null;
  /**
   * Long-rental discounts: the best tier whose minDays ≤ the booking's length applies.
   */
  lengthDiscounts?: Array<GetRentalSettingResponseDataDefaultsLengthDiscounts> | null;
  /**
   * Seasonal / peak pricing: days inside a range are priced up (+bps) or down (−bps).
   */
  seasonal?: Array<GetRentalSettingResponseDataDefaultsSeasonal> | null;
  lastMinute?: GetRentalSettingResponseDataDefaultsLastMinute | null;
  /**
   * Unused days when it comes back early: none, half of them, or all of them.
   */
  earlyReturn?: GetRentalSettingResponseDataDefaultsEarlyReturnEnum;
  deposit?: GetRentalSettingResponseDataDefaultsDeposit | null;
  /**
   * Waive the deposit for members of this loyalty tier (track D's loyalty club; null = never).
   */
  depositWaiveLoyaltyTierId?: string | null;
  /**
   * Waive it for renters who have returned a rental cleanly before.
   */
  depositWaiveRepeatRenters?: boolean | null;
  damageWaiver?: GetRentalSettingResponseDataDefaultsDamageWaiver | null;
  cleaningFeeCents?: number | null;
  lateFeePerDayCents?: number | null;
  lateGraceHours?: number | null;
  /**
   * What a never-returned item costs; null = the listing price.
   */
  lostItemCents?: number | null;
  /**
   * Units that can be out at once.
   */
  quantity?: number | null;
  bufferBeforeDays?: number | null;
  bufferAfterDays?: number | null;
  blackouts?: Array<StartEnd> | null;
  /**
   * Minimum days between booking and start (it has to reach the renter).
   */
  leadDays?: number | null;
  /**
   * How far ahead a start may be booked.
   */
  advanceDays?: number | null;
  /**
   * Allowed start weekdays (0 = Sunday … 6 = Saturday); empty = any day.
   */
  startDays?: Array<number> | null;
  /**
   * Ship both ways (Crossly buys both labels).
   */
  shipping?: boolean | null;
  pickup?: GetRentalSettingResponseDataDefaultsPickup | null;
  shippingPaidBy?: GetRentalSettingResponseDataDefaultsShippingPaidByEnum;
  /**
   * Insure both legs (the label's declared value is the deposit).
   */
  insurance?: boolean | null;
  minRenterRating?: number | null;
  newRenterMaxConcurrent?: number | null;
  approval?: GetRentalSettingResponseDataDefaultsApprovalEnum;
  /**
   * Only members of this loyalty tier may book (null = anyone verified).
   */
  loyaltyTierOnlyId?: string | null;
  photosOut?: GetRentalSettingResponseDataDefaultsPhotosOut | null;
  photosArrival?: boolean | null;
  photosReturn?: boolean | null;
  photosBack?: GetRentalSettingResponseDataDefaultsPhotosBack | null;
  /**
   * A checklist the seller ticks at inspection (e.g. "lens cap", "strap").
   */
  checklist?: Array<string> | null;
  extensions?: GetRentalSettingResponseDataDefaultsExtensions | null;
  buyout?: GetRentalSettingResponseDataDefaultsBuyout | null;
  cancellation?: GetRentalSettingResponseDataDefaultsCancellation | null;
  lateEscalation?: Array<GetRentalSettingResponseDataDefaultsLateEscalation> | null;
  returnPolicy?: string | null;
}

export enum GetRentalSettingResponseDataDefaultsModeEnum {
  RentOnly = 'rent_only',
  SaleAndRent = 'sale_and_rent'
}/**
*/
export enum GetRentalSettingResponseDataDefaultsEarlyReturnEnum {
  Full = 'full',
  Partial = 'partial',
  None = 'none'
}/**
*/
export enum GetRentalSettingResponseDataDefaultsShippingPaidByEnum {
  Seller = 'seller',
  Renter = 'renter'
}/**
*/
export enum GetRentalSettingResponseDataDefaultsApprovalEnum {
  Instant = 'instant',
  Approval = 'approval'
}

export function GetRentalSettingResponseDataDefaultsFromJSON(json: any): GetRentalSettingResponseDataDefaults {
  return GetRentalSettingResponseDataDefaultsFromJSONTyped(json, false);
}

export function GetRentalSettingResponseDataDefaultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalSettingResponseDataDefaults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'dailyCents': !exists(json, 'dailyCents') ? undefined : json['dailyCents'],
    'weeklyCents': !exists(json, 'weeklyCents') ? undefined : json['weeklyCents'],
    'monthlyCents': !exists(json, 'monthlyCents') ? undefined : json['monthlyCents'],
    'weekendCents': !exists(json, 'weekendCents') ? undefined : json['weekendCents'],
    'minDays': !exists(json, 'minDays') ? undefined : json['minDays'],
    'maxDays': !exists(json, 'maxDays') ? undefined : json['maxDays'],
    'lengthDiscounts': !exists(json, 'lengthDiscounts') ? undefined : (json['lengthDiscounts'] === null ? null : (json['lengthDiscounts'] as Array<any>).map(GetRentalSettingResponseDataDefaultsLengthDiscountsFromJSON)),
    'seasonal': !exists(json, 'seasonal') ? undefined : (json['seasonal'] === null ? null : (json['seasonal'] as Array<any>).map(GetRentalSettingResponseDataDefaultsSeasonalFromJSON)),
    'lastMinute': !exists(json, 'lastMinute') ? undefined : GetRentalSettingResponseDataDefaultsLastMinuteFromJSON(json['lastMinute']),
    'earlyReturn': !exists(json, 'earlyReturn') ? undefined : json['earlyReturn'],
    'deposit': !exists(json, 'deposit') ? undefined : GetRentalSettingResponseDataDefaultsDepositFromJSON(json['deposit']),
    'depositWaiveLoyaltyTierId': !exists(json, 'depositWaiveLoyaltyTierId') ? undefined : json['depositWaiveLoyaltyTierId'],
    'depositWaiveRepeatRenters': !exists(json, 'depositWaiveRepeatRenters') ? undefined : json['depositWaiveRepeatRenters'],
    'damageWaiver': !exists(json, 'damageWaiver') ? undefined : GetRentalSettingResponseDataDefaultsDamageWaiverFromJSON(json['damageWaiver']),
    'cleaningFeeCents': !exists(json, 'cleaningFeeCents') ? undefined : json['cleaningFeeCents'],
    'lateFeePerDayCents': !exists(json, 'lateFeePerDayCents') ? undefined : json['lateFeePerDayCents'],
    'lateGraceHours': !exists(json, 'lateGraceHours') ? undefined : json['lateGraceHours'],
    'lostItemCents': !exists(json, 'lostItemCents') ? undefined : json['lostItemCents'],
    'quantity': !exists(json, 'quantity') ? undefined : json['quantity'],
    'bufferBeforeDays': !exists(json, 'bufferBeforeDays') ? undefined : json['bufferBeforeDays'],
    'bufferAfterDays': !exists(json, 'bufferAfterDays') ? undefined : json['bufferAfterDays'],
    'blackouts': !exists(json, 'blackouts') ? undefined : (json['blackouts'] === null ? null : (json['blackouts'] as Array<any>).map(StartEndFromJSON)),
    'leadDays': !exists(json, 'leadDays') ? undefined : json['leadDays'],
    'advanceDays': !exists(json, 'advanceDays') ? undefined : json['advanceDays'],
    'startDays': !exists(json, 'startDays') ? undefined : json['startDays'],
    'shipping': !exists(json, 'shipping') ? undefined : json['shipping'],
    'pickup': !exists(json, 'pickup') ? undefined : GetRentalSettingResponseDataDefaultsPickupFromJSON(json['pickup']),
    'shippingPaidBy': !exists(json, 'shippingPaidBy') ? undefined : json['shippingPaidBy'],
    'insurance': !exists(json, 'insurance') ? undefined : json['insurance'],
    'minRenterRating': !exists(json, 'minRenterRating') ? undefined : json['minRenterRating'],
    'newRenterMaxConcurrent': !exists(json, 'newRenterMaxConcurrent') ? undefined : json['newRenterMaxConcurrent'],
    'approval': !exists(json, 'approval') ? undefined : json['approval'],
    'loyaltyTierOnlyId': !exists(json, 'loyaltyTierOnlyId') ? undefined : json['loyaltyTierOnlyId'],
    'photosOut': !exists(json, 'photosOut') ? undefined : GetRentalSettingResponseDataDefaultsPhotosOutFromJSON(json['photosOut']),
    'photosArrival': !exists(json, 'photosArrival') ? undefined : json['photosArrival'],
    'photosReturn': !exists(json, 'photosReturn') ? undefined : json['photosReturn'],
    'photosBack': !exists(json, 'photosBack') ? undefined : GetRentalSettingResponseDataDefaultsPhotosBackFromJSON(json['photosBack']),
    'checklist': !exists(json, 'checklist') ? undefined : json['checklist'],
    'extensions': !exists(json, 'extensions') ? undefined : GetRentalSettingResponseDataDefaultsExtensionsFromJSON(json['extensions']),
    'buyout': !exists(json, 'buyout') ? undefined : GetRentalSettingResponseDataDefaultsBuyoutFromJSON(json['buyout']),
    'cancellation': !exists(json, 'cancellation') ? undefined : GetRentalSettingResponseDataDefaultsCancellationFromJSON(json['cancellation']),
    'lateEscalation': !exists(json, 'lateEscalation') ? undefined : (json['lateEscalation'] === null ? null : (json['lateEscalation'] as Array<any>).map(GetRentalSettingResponseDataDefaultsLateEscalationFromJSON)),
    'returnPolicy': !exists(json, 'returnPolicy') ? undefined : json['returnPolicy'],
  };
}

export function GetRentalSettingResponseDataDefaultsToJSON(value?: GetRentalSettingResponseDataDefaults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'dailyCents': value.dailyCents,
    'weeklyCents': value.weeklyCents,
    'monthlyCents': value.monthlyCents,
    'weekendCents': value.weekendCents,
    'minDays': value.minDays,
    'maxDays': value.maxDays,
    'lengthDiscounts': value.lengthDiscounts === undefined ? undefined : (value.lengthDiscounts === null ? null : (value.lengthDiscounts as Array<any>).map(GetRentalSettingResponseDataDefaultsLengthDiscountsToJSON)),
    'seasonal': value.seasonal === undefined ? undefined : (value.seasonal === null ? null : (value.seasonal as Array<any>).map(GetRentalSettingResponseDataDefaultsSeasonalToJSON)),
    'lastMinute': GetRentalSettingResponseDataDefaultsLastMinuteToJSON(value.lastMinute),
    'earlyReturn': value.earlyReturn,
    'deposit': GetRentalSettingResponseDataDefaultsDepositToJSON(value.deposit),
    'depositWaiveLoyaltyTierId': value.depositWaiveLoyaltyTierId,
    'depositWaiveRepeatRenters': value.depositWaiveRepeatRenters,
    'damageWaiver': GetRentalSettingResponseDataDefaultsDamageWaiverToJSON(value.damageWaiver),
    'cleaningFeeCents': value.cleaningFeeCents,
    'lateFeePerDayCents': value.lateFeePerDayCents,
    'lateGraceHours': value.lateGraceHours,
    'lostItemCents': value.lostItemCents,
    'quantity': value.quantity,
    'bufferBeforeDays': value.bufferBeforeDays,
    'bufferAfterDays': value.bufferAfterDays,
    'blackouts': value.blackouts === undefined ? undefined : (value.blackouts === null ? null : (value.blackouts as Array<any>).map(StartEndToJSON)),
    'leadDays': value.leadDays,
    'advanceDays': value.advanceDays,
    'startDays': value.startDays,
    'shipping': value.shipping,
    'pickup': GetRentalSettingResponseDataDefaultsPickupToJSON(value.pickup),
    'shippingPaidBy': value.shippingPaidBy,
    'insurance': value.insurance,
    'minRenterRating': value.minRenterRating,
    'newRenterMaxConcurrent': value.newRenterMaxConcurrent,
    'approval': value.approval,
    'loyaltyTierOnlyId': value.loyaltyTierOnlyId,
    'photosOut': GetRentalSettingResponseDataDefaultsPhotosOutToJSON(value.photosOut),
    'photosArrival': value.photosArrival,
    'photosReturn': value.photosReturn,
    'photosBack': GetRentalSettingResponseDataDefaultsPhotosBackToJSON(value.photosBack),
    'checklist': value.checklist,
    'extensions': GetRentalSettingResponseDataDefaultsExtensionsToJSON(value.extensions),
    'buyout': GetRentalSettingResponseDataDefaultsBuyoutToJSON(value.buyout),
    'cancellation': GetRentalSettingResponseDataDefaultsCancellationToJSON(value.cancellation),
    'lateEscalation': value.lateEscalation === undefined ? undefined : (value.lateEscalation === null ? null : (value.lateEscalation as Array<any>).map(GetRentalSettingResponseDataDefaultsLateEscalationToJSON)),
    'returnPolicy': value.returnPolicy,
  };
}

