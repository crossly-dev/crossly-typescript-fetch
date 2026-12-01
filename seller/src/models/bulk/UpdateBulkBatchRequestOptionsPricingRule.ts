import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBulkBatchRequestOptionsPricingRule {
  percentOfMarket?: number;
  floorCents?: number;
  ceilingCents?: number;
  roundToCents?: number;
  bands?: Array<{ [key: string]: any; }>;
}

export function UpdateBulkBatchRequestOptionsPricingRuleFromJSON(json: any): UpdateBulkBatchRequestOptionsPricingRule {
  return UpdateBulkBatchRequestOptionsPricingRuleFromJSONTyped(json, false);
}

export function UpdateBulkBatchRequestOptionsPricingRuleFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBulkBatchRequestOptionsPricingRule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'percentOfMarket': !exists(json, 'percentOfMarket') ? undefined : json['percentOfMarket'],
    'floorCents': !exists(json, 'floorCents') ? undefined : json['floorCents'],
    'ceilingCents': !exists(json, 'ceilingCents') ? undefined : json['ceilingCents'],
    'roundToCents': !exists(json, 'roundToCents') ? undefined : json['roundToCents'],
    'bands': !exists(json, 'bands') ? undefined : json['bands'],
  };
}

export function UpdateBulkBatchRequestOptionsPricingRuleToJSON(value?: UpdateBulkBatchRequestOptionsPricingRule | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'percentOfMarket': value.percentOfMarket,
    'floorCents': value.floorCents,
    'ceilingCents': value.ceilingCents,
    'roundToCents': value.roundToCents,
    'bands': value.bands,
  };
}

