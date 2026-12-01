import { exists, mapValues } from '../../runtime.ts';
export interface ListMarketplaceAdRulesItemLastRunSummary {
  matched: number;
  enrolled: number;
  removed: number;
  skippedMargin: number;
  failed: number;
  error?: string | null;
}

export function ListMarketplaceAdRulesItemLastRunSummaryFromJSON(json: any): ListMarketplaceAdRulesItemLastRunSummary {
  return ListMarketplaceAdRulesItemLastRunSummaryFromJSONTyped(json, false);
}

export function ListMarketplaceAdRulesItemLastRunSummaryFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketplaceAdRulesItemLastRunSummary {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'matched': json['matched'],
    'enrolled': json['enrolled'],
    'removed': json['removed'],
    'skippedMargin': json['skippedMargin'],
    'failed': json['failed'],
    'error': !exists(json, 'error') ? undefined : json['error'],
  };
}

export function ListMarketplaceAdRulesItemLastRunSummaryToJSON(value?: ListMarketplaceAdRulesItemLastRunSummary | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'matched': value.matched,
    'enrolled': value.enrolled,
    'removed': value.removed,
    'skippedMargin': value.skippedMargin,
    'failed': value.failed,
    'error': value.error,
  };
}

