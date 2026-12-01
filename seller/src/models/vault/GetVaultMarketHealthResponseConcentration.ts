import { GetVaultMarketHealthResponseConcentrationByCategory, GetVaultMarketHealthResponseConcentrationByCategoryFromJSON, GetVaultMarketHealthResponseConcentrationByCategoryToJSON } from './GetVaultMarketHealthResponseConcentrationByCategory.ts';
import { GetVaultMarketHealthResponseConcentrationSingleItem, GetVaultMarketHealthResponseConcentrationSingleItemFromJSON, GetVaultMarketHealthResponseConcentrationSingleItemToJSON } from './GetVaultMarketHealthResponseConcentrationSingleItem.ts';
export interface GetVaultMarketHealthResponseConcentration {
	totalCents: number;
	singleItem: GetVaultMarketHealthResponseConcentrationSingleItem;
	byCategory: GetVaultMarketHealthResponseConcentrationByCategory;
	byGrade: GetVaultMarketHealthResponseConcentrationByCategory;
	byGrader: GetVaultMarketHealthResponseConcentrationByCategory;
}
export function GetVaultMarketHealthResponseConcentrationFromJSON(json: any): GetVaultMarketHealthResponseConcentration {
	return GetVaultMarketHealthResponseConcentrationFromJSONTyped(json, false);
}
export function GetVaultMarketHealthResponseConcentrationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseConcentration {
	if (json == null) return json;
	return {
		'totalCents': json['totalCents'],
		'singleItem': GetVaultMarketHealthResponseConcentrationSingleItemFromJSON(json['singleItem']),
		'byCategory': GetVaultMarketHealthResponseConcentrationByCategoryFromJSON(json['byCategory']),
		'byGrade': GetVaultMarketHealthResponseConcentrationByCategoryFromJSON(json['byGrade']),
		'byGrader': GetVaultMarketHealthResponseConcentrationByCategoryFromJSON(json['byGrader']),
	};
}
export function GetVaultMarketHealthResponseConcentrationToJSON(value?: GetVaultMarketHealthResponseConcentration | null): any {
	if (value == null) return value;
	return {
		'totalCents': value.totalCents,
		'singleItem': GetVaultMarketHealthResponseConcentrationSingleItemToJSON(value.singleItem),
		'byCategory': GetVaultMarketHealthResponseConcentrationByCategoryToJSON(value.byCategory),
		'byGrade': GetVaultMarketHealthResponseConcentrationByCategoryToJSON(value.byGrade),
		'byGrader': GetVaultMarketHealthResponseConcentrationByCategoryToJSON(value.byGrader),
	};
}
