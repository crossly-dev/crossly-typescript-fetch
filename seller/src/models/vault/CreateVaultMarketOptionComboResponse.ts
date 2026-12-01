import { CreateVaultMarketOptionCoveredCallResponseOneOf1Fills, CreateVaultMarketOptionCoveredCallResponseOneOf1FillsFromJSON, CreateVaultMarketOptionCoveredCallResponseOneOf1FillsToJSON } from './CreateVaultMarketOptionCoveredCallResponseOneOf1Fills.ts';
import { ListVaultMarketOptionCombosItem, ListVaultMarketOptionCombosItemFromJSON, ListVaultMarketOptionCombosItemToJSON } from './ListVaultMarketOptionCombosItem.ts';
export interface CreateVaultMarketOptionComboResponse {
	combo: ListVaultMarketOptionCombosItem;
	fills: Array<CreateVaultMarketOptionCoveredCallResponseOneOf1Fills>;
	duplicate: boolean;
}
export function CreateVaultMarketOptionComboResponseFromJSON(json: any): CreateVaultMarketOptionComboResponse {
	return CreateVaultMarketOptionComboResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionComboResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionComboResponse {
	if (json == null) return json;
	return {
		'combo': ListVaultMarketOptionCombosItemFromJSON(json['combo']),
		'fills': ((json['fills'] as Array<any>).map(CreateVaultMarketOptionCoveredCallResponseOneOf1FillsFromJSON)),
		'duplicate': json['duplicate'],
	};
}
export function CreateVaultMarketOptionComboResponseToJSON(value?: CreateVaultMarketOptionComboResponse | null): any {
	if (value == null) return value;
	return {
		'combo': ListVaultMarketOptionCombosItemToJSON(value.combo),
		'fills': ((value.fills as Array<any>).map(CreateVaultMarketOptionCoveredCallResponseOneOf1FillsToJSON)),
		'duplicate': value.duplicate,
	};
}
