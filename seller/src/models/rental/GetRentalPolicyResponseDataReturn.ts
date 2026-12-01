import { GetRentalPolicyResponseDataReturnArrivalPhotos, GetRentalPolicyResponseDataReturnArrivalPhotosFromJSON, GetRentalPolicyResponseDataReturnArrivalPhotosToJSON } from './GetRentalPolicyResponseDataReturnArrivalPhotos.ts';
export interface GetRentalPolicyResponseDataReturn {
	/** The preset id, or null when nothing is set (the built-in default). */
	presetId?: string | null;
	presetName?: string | null;
	/** Where in the cascade it came from (listing, store, seller default, …). */
	level: GetRentalPolicyResponseDataReturnLevelEnum;
	/** One line a renter reads ("30 days · seller pays"). */
	summary?: string | null;
	/** The seller's editor for this policy (Settings › Policies), or the list to create one when none is set. */
	editPath: string;
	protections: Array<string>;
	arrivalPhotos: GetRentalPolicyResponseDataReturnArrivalPhotos;
	/** Days after the return the seller may claim on the deposit; null = the rentals default. */
	claimWindowDays?: number | null;
}
export enum GetRentalPolicyResponseDataReturnLevelEnum {
	Default = 'default',
	Override = 'override',
	Legacy = 'legacy',
	Listing = 'listing',
	Store = 'store',
	SellerDefault = 'seller_default'
}
export function GetRentalPolicyResponseDataReturnFromJSON(json: any): GetRentalPolicyResponseDataReturn {
	return GetRentalPolicyResponseDataReturnFromJSONTyped(json, false);
}
export function GetRentalPolicyResponseDataReturnFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalPolicyResponseDataReturn {
	if (json == null) return json;
	return {
		'presetId': json['presetId'] ?? undefined,
		'presetName': json['presetName'] ?? undefined,
		'level': json['level'],
		'summary': json['summary'] ?? undefined,
		'editPath': json['editPath'],
		'protections': json['protections'],
		'arrivalPhotos': GetRentalPolicyResponseDataReturnArrivalPhotosFromJSON(json['arrivalPhotos']),
		'claimWindowDays': json['claimWindowDays'] ?? undefined,
	};
}
export function GetRentalPolicyResponseDataReturnToJSON(value?: GetRentalPolicyResponseDataReturn | null): any {
	if (value == null) return value;
	return {
		'presetId': value.presetId,
		'presetName': value.presetName,
		'level': value.level,
		'summary': value.summary,
		'editPath': value.editPath,
		'protections': value.protections,
		'arrivalPhotos': GetRentalPolicyResponseDataReturnArrivalPhotosToJSON(value.arrivalPhotos),
		'claimWindowDays': value.claimWindowDays,
	};
}
