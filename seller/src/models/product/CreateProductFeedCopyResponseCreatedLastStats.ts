import { exists, mapValues } from '../../runtime.ts';
export interface CreateProductFeedCopyResponseCreatedLastStats {
  items: number;
  /**
   * Items written with at least one error-severity issue (the channel will reject them).
   */
  itemsWithErrors: number;
  issues: { [key: string]: any; };
  generatedAt: string;
}

export function CreateProductFeedCopyResponseCreatedLastStatsFromJSON(json: any): CreateProductFeedCopyResponseCreatedLastStats {
  return CreateProductFeedCopyResponseCreatedLastStatsFromJSONTyped(json, false);
}

export function CreateProductFeedCopyResponseCreatedLastStatsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedCopyResponseCreatedLastStats {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'items': json['items'],
    'itemsWithErrors': json['itemsWithErrors'],
    'issues': json['issues'],
    'generatedAt': json['generatedAt'],
  };
}

export function CreateProductFeedCopyResponseCreatedLastStatsToJSON(value?: CreateProductFeedCopyResponseCreatedLastStats | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'items': value.items,
    'itemsWithErrors': value.itemsWithErrors,
    'issues': value.issues,
    'generatedAt': value.generatedAt,
  };
}

