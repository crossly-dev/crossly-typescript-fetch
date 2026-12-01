import { exists } from '../../runtime.ts';
import { UpdateBulkBatchRequestOptionsPriceRule, UpdateBulkBatchRequestOptionsPriceRuleFromJSON, UpdateBulkBatchRequestOptionsPriceRuleToJSON } from './UpdateBulkBatchRequestOptionsPriceRule.ts';
import { UpdateBulkBatchRequestOptionsPricingRule, UpdateBulkBatchRequestOptionsPricingRuleFromJSON, UpdateBulkBatchRequestOptionsPricingRuleToJSON } from './UpdateBulkBatchRequestOptionsPricingRule.ts';
/** Merged into the stored options, not replacing them. */
export interface UpdateBulkBatchRequestOptions {
	rows?: number;
	cols?: number;
	detailCrops?: boolean;
	pricingRule?: UpdateBulkBatchRequestOptionsPricingRule;
	condition?: string | null;
	priceRule?: UpdateBulkBatchRequestOptionsPriceRule | null;
	templateId?: string;
	grouping?: UpdateBulkBatchRequestOptionsGroupingEnum;
	photosPerItem?: number;
	magicMode?: UpdateBulkBatchRequestOptionsMagicModeEnum;
}
export enum UpdateBulkBatchRequestOptionsGroupingEnum {
	Fixed = 'fixed',
	Manual = 'manual',
	Pairs = 'pairs'
}/**
*/
export enum UpdateBulkBatchRequestOptionsMagicModeEnum {
	Off = 'off',
	Auto = 'auto',
	ReviewAll = 'review_all'
}
export function UpdateBulkBatchRequestOptionsFromJSON(json: any): UpdateBulkBatchRequestOptions {
	return UpdateBulkBatchRequestOptionsFromJSONTyped(json, false);
}
export function UpdateBulkBatchRequestOptionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBulkBatchRequestOptions {
	if (json == null) return json;
	return {
		'rows': json['rows'] ?? undefined,
		'cols': json['cols'] ?? undefined,
		'detailCrops': json['detailCrops'] ?? undefined,
		'pricingRule': !exists(json, 'pricingRule') ? undefined : UpdateBulkBatchRequestOptionsPricingRuleFromJSON(json['pricingRule']),
		'condition': json['condition'] ?? undefined,
		'priceRule': !exists(json, 'priceRule') ? undefined : UpdateBulkBatchRequestOptionsPriceRuleFromJSON(json['priceRule']),
		'templateId': json['templateId'] ?? undefined,
		'grouping': json['grouping'] ?? undefined,
		'photosPerItem': json['photosPerItem'] ?? undefined,
		'magicMode': json['magicMode'] ?? undefined,
	};
}
export function UpdateBulkBatchRequestOptionsToJSON(value?: UpdateBulkBatchRequestOptions | null): any {
	if (value == null) return value;
	return {
		'rows': value.rows,
		'cols': value.cols,
		'detailCrops': value.detailCrops,
		'pricingRule': UpdateBulkBatchRequestOptionsPricingRuleToJSON(value.pricingRule),
		'condition': value.condition,
		'priceRule': UpdateBulkBatchRequestOptionsPriceRuleToJSON(value.priceRule),
		'templateId': value.templateId,
		'grouping': value.grouping,
		'photosPerItem': value.photosPerItem,
		'magicMode': value.magicMode,
	};
}
