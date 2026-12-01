import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBulkBatchRequestOptionsPriceRule {
  kind: string;
  pct?: number;
}

export function UpdateBulkBatchRequestOptionsPriceRuleFromJSON(json: any): UpdateBulkBatchRequestOptionsPriceRule {
  return UpdateBulkBatchRequestOptionsPriceRuleFromJSONTyped(json, false);
}

export function UpdateBulkBatchRequestOptionsPriceRuleFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBulkBatchRequestOptionsPriceRule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'pct': !exists(json, 'pct') ? undefined : json['pct'],
  };
}

export function UpdateBulkBatchRequestOptionsPriceRuleToJSON(value?: UpdateBulkBatchRequestOptionsPriceRule | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'pct': value.pct,
  };
}

