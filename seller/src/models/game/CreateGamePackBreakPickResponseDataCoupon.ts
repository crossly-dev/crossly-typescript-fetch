/** The coupon this win earned (null on a loss, or past the daily coupon). */
export interface CreateGamePackBreakPickResponseDataCoupon {
	id: string;
	game: string;
	valueCents: number;
	status: CreateGamePackBreakPickResponseDataCouponStatusEnum;
	earnedAt: number;
	expiresAt: number;
	/** Bucks it paid, once redeemed. */
	paidCents?: number | null;
}
export enum CreateGamePackBreakPickResponseDataCouponStatusEnum {
	Expired = 'expired',
	Live = 'live',
	Redeemed = 'redeemed'
}
export function CreateGamePackBreakPickResponseDataCouponFromJSON(json: any): CreateGamePackBreakPickResponseDataCoupon {
	return CreateGamePackBreakPickResponseDataCouponFromJSONTyped(json, false);
}
export function CreateGamePackBreakPickResponseDataCouponFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGamePackBreakPickResponseDataCoupon {
	if (json == null) return json;
	return {
		'id': json['id'],
		'game': json['game'],
		'valueCents': json['valueCents'],
		'status': json['status'],
		'earnedAt': json['earnedAt'],
		'expiresAt': json['expiresAt'],
		'paidCents': json['paidCents'] ?? undefined,
	};
}
export function CreateGamePackBreakPickResponseDataCouponToJSON(value?: CreateGamePackBreakPickResponseDataCoupon | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'game': value.game,
		'valueCents': value.valueCents,
		'status': value.status,
		'earnedAt': value.earnedAt,
		'expiresAt': value.expiresAt,
		'paidCents': value.paidCents,
	};
}
