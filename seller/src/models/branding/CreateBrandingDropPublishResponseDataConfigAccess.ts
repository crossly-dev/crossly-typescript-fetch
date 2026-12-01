import { CreateBrandingDropPublishResponseDataConfigAccessModesItem, CreateBrandingDropPublishResponseDataConfigAccessModesItemFromJSON, CreateBrandingDropPublishResponseDataConfigAccessModesItemToJSON } from './CreateBrandingDropPublishResponseDataConfigAccessModesItem.ts';
export interface CreateBrandingDropPublishResponseDataConfigAccess {
	modes: Array<CreateBrandingDropPublishResponseDataConfigAccessModesItem>;
	/** Crossly One members and loyalty members with the early_access_drops perk may buy during the countdown. */
	earlyAccess: boolean;
	loyaltyTierMin?: string | null;
	tokenGate?: { [key: string]: any; } | null;
	inviteCode?: string | null;
	regionsAllowed?: Array<string> | null;
	regionsBlocked?: Array<string> | null;
}
export function CreateBrandingDropPublishResponseDataConfigAccessFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigAccess {
	return CreateBrandingDropPublishResponseDataConfigAccessFromJSONTyped(json, false);
}
export function CreateBrandingDropPublishResponseDataConfigAccessFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigAccess {
	if (json == null) return json;
	return {
		'modes': ((json['modes'] as Array<any>).map(CreateBrandingDropPublishResponseDataConfigAccessModesItemFromJSON)),
		'earlyAccess': json['earlyAccess'],
		'loyaltyTierMin': json['loyaltyTierMin'] ?? undefined,
		'tokenGate': json['tokenGate'] ?? undefined,
		'inviteCode': json['inviteCode'] ?? undefined,
		'regionsAllowed': json['regionsAllowed'] ?? undefined,
		'regionsBlocked': json['regionsBlocked'] ?? undefined,
	};
}
export function CreateBrandingDropPublishResponseDataConfigAccessToJSON(value?: CreateBrandingDropPublishResponseDataConfigAccess | null): any {
	if (value == null) return value;
	return {
		'modes': ((value.modes as Array<any>).map(CreateBrandingDropPublishResponseDataConfigAccessModesItemToJSON)),
		'earlyAccess': value.earlyAccess,
		'loyaltyTierMin': value.loyaltyTierMin,
		'tokenGate': value.tokenGate,
		'inviteCode': value.inviteCode,
		'regionsAllowed': value.regionsAllowed,
		'regionsBlocked': value.regionsBlocked,
	};
}
