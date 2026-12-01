import { exists } from '../../runtime.ts';
import { GetRentalSettingResponseDataDefaultsBuyout, GetRentalSettingResponseDataDefaultsBuyoutFromJSON, GetRentalSettingResponseDataDefaultsBuyoutToJSON } from './GetRentalSettingResponseDataDefaultsBuyout.ts';
import { GetRentalSettingResponseDataDefaultsCancellation, GetRentalSettingResponseDataDefaultsCancellationFromJSON, GetRentalSettingResponseDataDefaultsCancellationToJSON } from './GetRentalSettingResponseDataDefaultsCancellation.ts';
import { GetRentalSettingResponseDataDefaultsDamageWaiver, GetRentalSettingResponseDataDefaultsDamageWaiverFromJSON, GetRentalSettingResponseDataDefaultsDamageWaiverToJSON } from './GetRentalSettingResponseDataDefaultsDamageWaiver.ts';
import { GetRentalSettingResponseDataDefaultsDeposit, GetRentalSettingResponseDataDefaultsDepositFromJSON, GetRentalSettingResponseDataDefaultsDepositToJSON } from './GetRentalSettingResponseDataDefaultsDeposit.ts';
import { GetRentalSettingResponseDataDefaultsExtensions, GetRentalSettingResponseDataDefaultsExtensionsFromJSON, GetRentalSettingResponseDataDefaultsExtensionsToJSON } from './GetRentalSettingResponseDataDefaultsExtensions.ts';
import { GetRentalSettingResponseDataDefaultsLastMinute, GetRentalSettingResponseDataDefaultsLastMinuteFromJSON, GetRentalSettingResponseDataDefaultsLastMinuteToJSON } from './GetRentalSettingResponseDataDefaultsLastMinute.ts';
import { GetRentalSettingResponseDataDefaultsLateEscalation, GetRentalSettingResponseDataDefaultsLateEscalationFromJSON, GetRentalSettingResponseDataDefaultsLateEscalationToJSON } from './GetRentalSettingResponseDataDefaultsLateEscalation.ts';
import { GetRentalSettingResponseDataDefaultsLengthDiscounts, GetRentalSettingResponseDataDefaultsLengthDiscountsFromJSON, GetRentalSettingResponseDataDefaultsLengthDiscountsToJSON } from './GetRentalSettingResponseDataDefaultsLengthDiscounts.ts';
import { GetRentalSettingResponseDataDefaultsPhotosBack, GetRentalSettingResponseDataDefaultsPhotosBackFromJSON, GetRentalSettingResponseDataDefaultsPhotosBackToJSON } from './GetRentalSettingResponseDataDefaultsPhotosBack.ts';
import { GetRentalSettingResponseDataDefaultsPhotosOut, GetRentalSettingResponseDataDefaultsPhotosOutFromJSON, GetRentalSettingResponseDataDefaultsPhotosOutToJSON } from './GetRentalSettingResponseDataDefaultsPhotosOut.ts';
import { GetRentalSettingResponseDataDefaultsPickup, GetRentalSettingResponseDataDefaultsPickupFromJSON, GetRentalSettingResponseDataDefaultsPickupToJSON } from './GetRentalSettingResponseDataDefaultsPickup.ts';
import { GetRentalSettingResponseDataDefaultsSeasonal, GetRentalSettingResponseDataDefaultsSeasonalFromJSON, GetRentalSettingResponseDataDefaultsSeasonalToJSON } from './GetRentalSettingResponseDataDefaultsSeasonal.ts';
import { StartEnd, StartEndFromJSON, StartEndToJSON } from '../common/StartEnd.ts';
export interface GetRentalSettingResponseDataDefaults {
	mode?: GetRentalSettingResponseDataDefaultsModeEnum;
	dailyCents?: number | null;
	weeklyCents?: number | null;
	monthlyCents?: number | null;
	/** A Friday–Sunday (or Saturday–Sunday) booking of up to 3 days, when it's cheaper than the day rate. */
	weekendCents?: number | null;
	minDays?: number | null;
	maxDays?: number | null;
	/** Long-rental discounts: the best tier whose minDays ≤ the booking's length applies. */
	lengthDiscounts?: Array<GetRentalSettingResponseDataDefaultsLengthDiscounts> | null;
	/** Seasonal / peak pricing: days inside a range are priced up (+bps) or down (−bps). */
	seasonal?: Array<GetRentalSettingResponseDataDefaultsSeasonal> | null;
	lastMinute?: GetRentalSettingResponseDataDefaultsLastMinute | null;
	/** Unused days when it comes back early: none, half of them, or all of them. */
	earlyReturn?: GetRentalSettingResponseDataDefaultsEarlyReturnEnum;
	deposit?: GetRentalSettingResponseDataDefaultsDeposit | null;
	/** Waive the deposit for members of this loyalty tier (track D's loyalty club; null = never). */
	depositWaiveLoyaltyTierId?: string | null;
	/** Waive it for renters who have returned a rental cleanly before. */
	depositWaiveRepeatRenters?: boolean | null;
	damageWaiver?: GetRentalSettingResponseDataDefaultsDamageWaiver | null;
	cleaningFeeCents?: number | null;
	lateFeePerDayCents?: number | null;
	lateGraceHours?: number | null;
	/** What a never-returned item costs; null = the listing price. */
	lostItemCents?: number | null;
	/** Units that can be out at once. */
	quantity?: number | null;
	bufferBeforeDays?: number | null;
	bufferAfterDays?: number | null;
	blackouts?: Array<StartEnd> | null;
	/** Minimum days between booking and start (it has to reach the renter). */
	leadDays?: number | null;
	/** How far ahead a start may be booked. */
	advanceDays?: number | null;
	/** Allowed start weekdays (0 = Sunday … 6 = Saturday); empty = any day. */
	startDays?: Array<number> | null;
	/** Ship both ways (Crossly buys both labels). */
	shipping?: boolean | null;
	pickup?: GetRentalSettingResponseDataDefaultsPickup | null;
	shippingPaidBy?: GetRentalSettingResponseDataDefaultsShippingPaidByEnum;
	/** Insure both legs (the label's declared value is the deposit). */
	insurance?: boolean | null;
	minRenterRating?: number | null;
	newRenterMaxConcurrent?: number | null;
	approval?: GetRentalSettingResponseDataDefaultsApprovalEnum;
	/** Only members of this loyalty tier may book (null = anyone verified). */
	loyaltyTierOnlyId?: string | null;
	photosOut?: GetRentalSettingResponseDataDefaultsPhotosOut | null;
	photosArrival?: boolean | null;
	photosReturn?: boolean | null;
	photosBack?: GetRentalSettingResponseDataDefaultsPhotosBack | null;
	/** A checklist the seller ticks at inspection (e.g. "lens cap", "strap"). */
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
	if (json == null) return json;
	return {
		'mode': json['mode'] ?? undefined,
		'dailyCents': json['dailyCents'] ?? undefined,
		'weeklyCents': json['weeklyCents'] ?? undefined,
		'monthlyCents': json['monthlyCents'] ?? undefined,
		'weekendCents': json['weekendCents'] ?? undefined,
		'minDays': json['minDays'] ?? undefined,
		'maxDays': json['maxDays'] ?? undefined,
		'lengthDiscounts': !exists(json, 'lengthDiscounts') ? undefined : (json['lengthDiscounts'] === null ? null : (json['lengthDiscounts'] as Array<any>).map(GetRentalSettingResponseDataDefaultsLengthDiscountsFromJSON)),
		'seasonal': !exists(json, 'seasonal') ? undefined : (json['seasonal'] === null ? null : (json['seasonal'] as Array<any>).map(GetRentalSettingResponseDataDefaultsSeasonalFromJSON)),
		'lastMinute': !exists(json, 'lastMinute') ? undefined : GetRentalSettingResponseDataDefaultsLastMinuteFromJSON(json['lastMinute']),
		'earlyReturn': json['earlyReturn'] ?? undefined,
		'deposit': !exists(json, 'deposit') ? undefined : GetRentalSettingResponseDataDefaultsDepositFromJSON(json['deposit']),
		'depositWaiveLoyaltyTierId': json['depositWaiveLoyaltyTierId'] ?? undefined,
		'depositWaiveRepeatRenters': json['depositWaiveRepeatRenters'] ?? undefined,
		'damageWaiver': !exists(json, 'damageWaiver') ? undefined : GetRentalSettingResponseDataDefaultsDamageWaiverFromJSON(json['damageWaiver']),
		'cleaningFeeCents': json['cleaningFeeCents'] ?? undefined,
		'lateFeePerDayCents': json['lateFeePerDayCents'] ?? undefined,
		'lateGraceHours': json['lateGraceHours'] ?? undefined,
		'lostItemCents': json['lostItemCents'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
		'bufferBeforeDays': json['bufferBeforeDays'] ?? undefined,
		'bufferAfterDays': json['bufferAfterDays'] ?? undefined,
		'blackouts': !exists(json, 'blackouts') ? undefined : (json['blackouts'] === null ? null : (json['blackouts'] as Array<any>).map(StartEndFromJSON)),
		'leadDays': json['leadDays'] ?? undefined,
		'advanceDays': json['advanceDays'] ?? undefined,
		'startDays': json['startDays'] ?? undefined,
		'shipping': json['shipping'] ?? undefined,
		'pickup': !exists(json, 'pickup') ? undefined : GetRentalSettingResponseDataDefaultsPickupFromJSON(json['pickup']),
		'shippingPaidBy': json['shippingPaidBy'] ?? undefined,
		'insurance': json['insurance'] ?? undefined,
		'minRenterRating': json['minRenterRating'] ?? undefined,
		'newRenterMaxConcurrent': json['newRenterMaxConcurrent'] ?? undefined,
		'approval': json['approval'] ?? undefined,
		'loyaltyTierOnlyId': json['loyaltyTierOnlyId'] ?? undefined,
		'photosOut': !exists(json, 'photosOut') ? undefined : GetRentalSettingResponseDataDefaultsPhotosOutFromJSON(json['photosOut']),
		'photosArrival': json['photosArrival'] ?? undefined,
		'photosReturn': json['photosReturn'] ?? undefined,
		'photosBack': !exists(json, 'photosBack') ? undefined : GetRentalSettingResponseDataDefaultsPhotosBackFromJSON(json['photosBack']),
		'checklist': json['checklist'] ?? undefined,
		'extensions': !exists(json, 'extensions') ? undefined : GetRentalSettingResponseDataDefaultsExtensionsFromJSON(json['extensions']),
		'buyout': !exists(json, 'buyout') ? undefined : GetRentalSettingResponseDataDefaultsBuyoutFromJSON(json['buyout']),
		'cancellation': !exists(json, 'cancellation') ? undefined : GetRentalSettingResponseDataDefaultsCancellationFromJSON(json['cancellation']),
		'lateEscalation': !exists(json, 'lateEscalation') ? undefined : (json['lateEscalation'] === null ? null : (json['lateEscalation'] as Array<any>).map(GetRentalSettingResponseDataDefaultsLateEscalationFromJSON)),
		'returnPolicy': json['returnPolicy'] ?? undefined,
	};
}
export function GetRentalSettingResponseDataDefaultsToJSON(value?: GetRentalSettingResponseDataDefaults | null): any {
	if (value == null) return value;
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
