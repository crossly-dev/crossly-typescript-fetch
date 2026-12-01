import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateBulkBatchRequestOptionsPriceRule,
  UpdateBulkBatchRequestOptionsPriceRuleFromJSON,
  UpdateBulkBatchRequestOptionsPriceRuleFromJSONTyped,
  UpdateBulkBatchRequestOptionsPriceRuleToJSON,
} from './UpdateBulkBatchRequestOptionsPriceRule.ts';
import {
  UpdateBulkBatchRequestOptionsPricingRule,
  UpdateBulkBatchRequestOptionsPricingRuleFromJSON,
  UpdateBulkBatchRequestOptionsPricingRuleFromJSONTyped,
  UpdateBulkBatchRequestOptionsPricingRuleToJSON,
} from './UpdateBulkBatchRequestOptionsPricingRule.ts';

/**
 * Merged into the stored options, not replacing them.
 */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rows': !exists(json, 'rows') ? undefined : json['rows'],
    'cols': !exists(json, 'cols') ? undefined : json['cols'],
    'detailCrops': !exists(json, 'detailCrops') ? undefined : json['detailCrops'],
    'pricingRule': !exists(json, 'pricingRule') ? undefined : UpdateBulkBatchRequestOptionsPricingRuleFromJSON(json['pricingRule']),
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'priceRule': !exists(json, 'priceRule') ? undefined : UpdateBulkBatchRequestOptionsPriceRuleFromJSON(json['priceRule']),
    'templateId': !exists(json, 'templateId') ? undefined : json['templateId'],
    'grouping': !exists(json, 'grouping') ? undefined : json['grouping'],
    'photosPerItem': !exists(json, 'photosPerItem') ? undefined : json['photosPerItem'],
    'magicMode': !exists(json, 'magicMode') ? undefined : json['magicMode'],
  };
}

export function UpdateBulkBatchRequestOptionsToJSON(value?: UpdateBulkBatchRequestOptions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

