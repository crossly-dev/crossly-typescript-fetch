import { exists } from '../../runtime.ts';
import { StartEnd, StartEndFromJSON, StartEndToJSON } from '../common/StartEnd.ts';
export interface UpdateRentalOfferRequest {
	dailyCents: number;
	depositCents: number;
	minDays: number;
	maxDays: number;
	bufferDays: number;
	weeklyCents?: number | null;
	rentOnly?: boolean;
	requireApproval?: boolean;
	active?: boolean;
	blackoutRanges?: Array<StartEnd>;
	returnPolicy?: string | null;
	/** 1129: the item's own rental options (@crosslister/shared/rentals RentalOptionsPatch); validated by the service. */
	options?: { [key: string]: any; };
	quantity?: number;
}
export function UpdateRentalOfferRequestFromJSON(json: any): UpdateRentalOfferRequest {
	return UpdateRentalOfferRequestFromJSONTyped(json, false);
}
export function UpdateRentalOfferRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateRentalOfferRequest {
	if (json == null) return json;
	return {
		'dailyCents': json['dailyCents'],
		'depositCents': json['depositCents'],
		'minDays': json['minDays'],
		'maxDays': json['maxDays'],
		'bufferDays': json['bufferDays'],
		'weeklyCents': json['weeklyCents'] ?? undefined,
		'rentOnly': json['rentOnly'] ?? undefined,
		'requireApproval': json['requireApproval'] ?? undefined,
		'active': json['active'] ?? undefined,
		'blackoutRanges': !exists(json, 'blackoutRanges') ? undefined : ((json['blackoutRanges'] as Array<any>).map(StartEndFromJSON)),
		'returnPolicy': json['returnPolicy'] ?? undefined,
		'options': json['options'] ?? undefined,
		'quantity': json['quantity'] ?? undefined,
	};
}
export function UpdateRentalOfferRequestToJSON(value?: UpdateRentalOfferRequest | null): any {
	if (value == null) return value;
	return {
		'dailyCents': value.dailyCents,
		'depositCents': value.depositCents,
		'minDays': value.minDays,
		'maxDays': value.maxDays,
		'bufferDays': value.bufferDays,
		'weeklyCents': value.weeklyCents,
		'rentOnly': value.rentOnly,
		'requireApproval': value.requireApproval,
		'active': value.active,
		'blackoutRanges': value.blackoutRanges === undefined ? undefined : ((value.blackoutRanges as Array<any>).map(StartEndToJSON)),
		'returnPolicy': value.returnPolicy,
		'options': value.options,
		'quantity': value.quantity,
	};
}
