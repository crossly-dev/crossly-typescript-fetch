import { ListBrandingDropsItemConfigLimitsBotProtection, ListBrandingDropsItemConfigLimitsBotProtectionFromJSON, ListBrandingDropsItemConfigLimitsBotProtectionToJSON } from './ListBrandingDropsItemConfigLimitsBotProtection.ts';
export interface ListBrandingDropsItemConfigLimits {
	botProtection: ListBrandingDropsItemConfigLimitsBotProtection;
	cartHoldMinutes: number;
	perBuyer?: number | null;
	perHousehold?: number | null;
	perPaymentMethod?: number | null;
}
export function ListBrandingDropsItemConfigLimitsFromJSON(json: any): ListBrandingDropsItemConfigLimits {
	return ListBrandingDropsItemConfigLimitsFromJSONTyped(json, false);
}
export function ListBrandingDropsItemConfigLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigLimits {
	if (json == null) return json;
	return {
		'botProtection': ListBrandingDropsItemConfigLimitsBotProtectionFromJSON(json['botProtection']),
		'cartHoldMinutes': json['cartHoldMinutes'],
		'perBuyer': json['perBuyer'] ?? undefined,
		'perHousehold': json['perHousehold'] ?? undefined,
		'perPaymentMethod': json['perPaymentMethod'] ?? undefined,
	};
}
export function ListBrandingDropsItemConfigLimitsToJSON(value?: ListBrandingDropsItemConfigLimits | null): any {
	if (value == null) return value;
	return {
		'botProtection': ListBrandingDropsItemConfigLimitsBotProtectionToJSON(value.botProtection),
		'cartHoldMinutes': value.cartHoldMinutes,
		'perBuyer': value.perBuyer,
		'perHousehold': value.perHousehold,
		'perPaymentMethod': value.perPaymentMethod,
	};
}
