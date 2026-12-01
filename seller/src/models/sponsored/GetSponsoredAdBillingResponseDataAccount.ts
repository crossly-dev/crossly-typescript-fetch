import { GetSponsoredAdBillingResponseDataAccountRails, GetSponsoredAdBillingResponseDataAccountRailsFromJSON, GetSponsoredAdBillingResponseDataAccountRailsToJSON } from './GetSponsoredAdBillingResponseDataAccountRails.ts';
export interface GetSponsoredAdBillingResponseDataAccount {
	snapshotAt?: string | null;
	grantedCents?: number | null;
	earnedCents?: number | null;
	/** Total headroom across the effective rails. */
	spendableCents: number;
	unbilledCents: number;
	availableCents: number;
	cbxStatus: GetSponsoredAdBillingResponseDataAccountCbxStatusEnum;
	cashBalanceCents: number;
	cashCreditCents: number;
	cbxSpendableCents: number;
	rails: GetSponsoredAdBillingResponseDataAccountRails;
}
export enum GetSponsoredAdBillingResponseDataAccountCbxStatusEnum {
	Live = 'live',
	NotSetUp = 'not_set_up'
}
export function GetSponsoredAdBillingResponseDataAccountFromJSON(json: any): GetSponsoredAdBillingResponseDataAccount {
	return GetSponsoredAdBillingResponseDataAccountFromJSONTyped(json, false);
}
export function GetSponsoredAdBillingResponseDataAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSponsoredAdBillingResponseDataAccount {
	if (json == null) return json;
	return {
		'snapshotAt': json['snapshotAt'] ?? undefined,
		'grantedCents': json['grantedCents'] ?? undefined,
		'earnedCents': json['earnedCents'] ?? undefined,
		'spendableCents': json['spendableCents'],
		'unbilledCents': json['unbilledCents'],
		'availableCents': json['availableCents'],
		'cbxStatus': json['cbxStatus'],
		'cashBalanceCents': json['cashBalanceCents'],
		'cashCreditCents': json['cashCreditCents'],
		'cbxSpendableCents': json['cbxSpendableCents'],
		'rails': GetSponsoredAdBillingResponseDataAccountRailsFromJSON(json['rails']),
	};
}
export function GetSponsoredAdBillingResponseDataAccountToJSON(value?: GetSponsoredAdBillingResponseDataAccount | null): any {
	if (value == null) return value;
	return {
		'snapshotAt': value.snapshotAt,
		'grantedCents': value.grantedCents,
		'earnedCents': value.earnedCents,
		'spendableCents': value.spendableCents,
		'unbilledCents': value.unbilledCents,
		'availableCents': value.availableCents,
		'cbxStatus': value.cbxStatus,
		'cashBalanceCents': value.cashBalanceCents,
		'cashCreditCents': value.cashCreditCents,
		'cbxSpendableCents': value.cbxSpendableCents,
		'rails': GetSponsoredAdBillingResponseDataAccountRailsToJSON(value.rails),
	};
}
