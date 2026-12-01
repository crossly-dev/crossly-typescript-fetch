export interface CreateBrandingDropPublishResponseDataConfigLimits {
	botProtection: { [key: string]: any; };
	cartHoldMinutes: number;
	perBuyer?: number | null;
	perHousehold?: number | null;
	perPaymentMethod?: number | null;
}
export function CreateBrandingDropPublishResponseDataConfigLimitsFromJSON(json: any): CreateBrandingDropPublishResponseDataConfigLimits {
	return CreateBrandingDropPublishResponseDataConfigLimitsFromJSONTyped(json, false);
}
export function CreateBrandingDropPublishResponseDataConfigLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfigLimits {
	if (json == null) return json;
	return {
		'botProtection': json['botProtection'],
		'cartHoldMinutes': json['cartHoldMinutes'],
		'perBuyer': json['perBuyer'] ?? undefined,
		'perHousehold': json['perHousehold'] ?? undefined,
		'perPaymentMethod': json['perPaymentMethod'] ?? undefined,
	};
}
export function CreateBrandingDropPublishResponseDataConfigLimitsToJSON(value?: CreateBrandingDropPublishResponseDataConfigLimits | null): any {
	if (value == null) return value;
	return {
		'botProtection': value.botProtection,
		'cartHoldMinutes': value.cartHoldMinutes,
		'perBuyer': value.perBuyer,
		'perHousehold': value.perHousehold,
		'perPaymentMethod': value.perPaymentMethod,
	};
}
