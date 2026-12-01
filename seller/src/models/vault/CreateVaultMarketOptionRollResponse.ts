import { exists } from '../../runtime.ts';
import { CreateVaultMarketOptionCoveredCallResponseOneOf1Fills, CreateVaultMarketOptionCoveredCallResponseOneOf1FillsFromJSON, CreateVaultMarketOptionCoveredCallResponseOneOf1FillsToJSON } from './CreateVaultMarketOptionCoveredCallResponseOneOf1Fills.ts';
import { ListVaultMarketOptionCombosItem, ListVaultMarketOptionCombosItemFromJSON, ListVaultMarketOptionCombosItemToJSON } from './ListVaultMarketOptionCombosItem.ts';
export interface CreateVaultMarketOptionRollResponse {
	rolled: boolean;
	combo: ListVaultMarketOptionCombosItem;
	practice?: boolean;
	makerNetCents?: number;
	legPricesCents?: Array<number>;
	fills?: Array<CreateVaultMarketOptionCoveredCallResponseOneOf1Fills>;
	duplicate?: boolean;
}
export function CreateVaultMarketOptionRollResponseFromJSON(json: any): CreateVaultMarketOptionRollResponse {
	return CreateVaultMarketOptionRollResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionRollResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionRollResponse {
	if (json == null) return json;
	return {
		'rolled': json['rolled'],
		'combo': ListVaultMarketOptionCombosItemFromJSON(json['combo']),
		'practice': json['practice'] ?? undefined,
		'makerNetCents': json['makerNetCents'] ?? undefined,
		'legPricesCents': json['legPricesCents'] ?? undefined,
		'fills': !exists(json, 'fills') ? undefined : ((json['fills'] as Array<any>).map(CreateVaultMarketOptionCoveredCallResponseOneOf1FillsFromJSON)),
		'duplicate': json['duplicate'] ?? undefined,
	};
}
export function CreateVaultMarketOptionRollResponseToJSON(value?: CreateVaultMarketOptionRollResponse | null): any {
	if (value == null) return value;
	return {
		'rolled': value.rolled,
		'combo': ListVaultMarketOptionCombosItemToJSON(value.combo),
		'practice': value.practice,
		'makerNetCents': value.makerNetCents,
		'legPricesCents': value.legPricesCents,
		'fills': value.fills === undefined ? undefined : ((value.fills as Array<any>).map(CreateVaultMarketOptionCoveredCallResponseOneOf1FillsToJSON)),
		'duplicate': value.duplicate,
	};
}
