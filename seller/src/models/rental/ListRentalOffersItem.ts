import { exists } from '../../runtime.ts';
import { GetRentalPolicyResponseData, GetRentalPolicyResponseDataFromJSON, GetRentalPolicyResponseDataToJSON } from './GetRentalPolicyResponseData.ts';
import { StartEnd, StartEndFromJSON, StartEndToJSON } from '../common/StartEnd.ts';
export interface ListRentalOffersItem {
	policy?: GetRentalPolicyResponseData | null;
	slug: string;
	listingId: string;
	title: string;
	imageUrl: string;
	createdAt: string;
	updatedAt: string;
	active: boolean;
	storefrontId?: string | null;
	quantity: number;
	platformListingId: string;
	options: { [key: string]: any; };
	sellerUserId: string;
	depositCents: number;
	minDays: number;
	maxDays: number;
	dailyCents: number;
	weeklyCents?: number | null;
	bufferDays: number;
	rentOnly: boolean;
	requireApproval: boolean;
	blackoutRanges: Array<StartEnd>;
	returnPolicy?: string | null;
}
export function ListRentalOffersItemFromJSON(json: any): ListRentalOffersItem {
	return ListRentalOffersItemFromJSONTyped(json, false);
}
export function ListRentalOffersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListRentalOffersItem {
	if (json == null) return json;
	return {
		'policy': !exists(json, 'policy') ? undefined : GetRentalPolicyResponseDataFromJSON(json['policy']),
		'slug': json['slug'],
		'listingId': json['listingId'],
		'title': json['title'],
		'imageUrl': json['imageUrl'],
		'createdAt': json['createdAt'],
		'updatedAt': json['updatedAt'],
		'active': json['active'],
		'storefrontId': json['storefrontId'] ?? undefined,
		'quantity': json['quantity'],
		'platformListingId': json['platformListingId'],
		'options': json['options'],
		'sellerUserId': json['sellerUserId'],
		'depositCents': json['depositCents'],
		'minDays': json['minDays'],
		'maxDays': json['maxDays'],
		'dailyCents': json['dailyCents'],
		'weeklyCents': json['weeklyCents'] ?? undefined,
		'bufferDays': json['bufferDays'],
		'rentOnly': json['rentOnly'],
		'requireApproval': json['requireApproval'],
		'blackoutRanges': ((json['blackoutRanges'] as Array<any>).map(StartEndFromJSON)),
		'returnPolicy': json['returnPolicy'] ?? undefined,
	};
}
export function ListRentalOffersItemToJSON(value?: ListRentalOffersItem | null): any {
	if (value == null) return value;
	return {
		'policy': GetRentalPolicyResponseDataToJSON(value.policy),
		'slug': value.slug,
		'listingId': value.listingId,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'createdAt': value.createdAt,
		'updatedAt': value.updatedAt,
		'active': value.active,
		'storefrontId': value.storefrontId,
		'quantity': value.quantity,
		'platformListingId': value.platformListingId,
		'options': value.options,
		'sellerUserId': value.sellerUserId,
		'depositCents': value.depositCents,
		'minDays': value.minDays,
		'maxDays': value.maxDays,
		'dailyCents': value.dailyCents,
		'weeklyCents': value.weeklyCents,
		'bufferDays': value.bufferDays,
		'rentOnly': value.rentOnly,
		'requireApproval': value.requireApproval,
		'blackoutRanges': ((value.blackoutRanges as Array<any>).map(StartEndToJSON)),
		'returnPolicy': value.returnPolicy,
	};
}
