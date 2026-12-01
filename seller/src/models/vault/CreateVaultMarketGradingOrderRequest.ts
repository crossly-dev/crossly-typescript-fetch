import { CreateVaultMarketGradingOrderRequestCards, CreateVaultMarketGradingOrderRequestCardsFromJSON, CreateVaultMarketGradingOrderRequestCardsToJSON } from './CreateVaultMarketGradingOrderRequestCards.ts';
export interface CreateVaultMarketGradingOrderRequest {
	graderSlug: string;
	tierSlug: string;
	cards: Array<CreateVaultMarketGradingOrderRequestCards>;
	addOns?: Array<string>;
	note?: string | null;
}
export function CreateVaultMarketGradingOrderRequestFromJSON(json: any): CreateVaultMarketGradingOrderRequest {
	return CreateVaultMarketGradingOrderRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketGradingOrderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketGradingOrderRequest {
	if (json == null) return json;
	return {
		'graderSlug': json['graderSlug'],
		'tierSlug': json['tierSlug'],
		'cards': ((json['cards'] as Array<any>).map(CreateVaultMarketGradingOrderRequestCardsFromJSON)),
		'addOns': json['addOns'] ?? undefined,
		'note': json['note'] ?? undefined,
	};
}
export function CreateVaultMarketGradingOrderRequestToJSON(value?: CreateVaultMarketGradingOrderRequest | null): any {
	if (value == null) return value;
	return {
		'graderSlug': value.graderSlug,
		'tierSlug': value.tierSlug,
		'cards': ((value.cards as Array<any>).map(CreateVaultMarketGradingOrderRequestCardsToJSON)),
		'addOns': value.addOns,
		'note': value.note,
	};
}
