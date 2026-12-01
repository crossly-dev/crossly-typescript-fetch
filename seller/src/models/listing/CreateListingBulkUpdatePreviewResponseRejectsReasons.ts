import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkUpdatePreviewResponseRejectsReasons {
  platform: string;
  reason: string;
  count: number;
}

export function CreateListingBulkUpdatePreviewResponseRejectsReasonsFromJSON(json: any): CreateListingBulkUpdatePreviewResponseRejectsReasons {
  return CreateListingBulkUpdatePreviewResponseRejectsReasonsFromJSONTyped(json, false);
}

export function CreateListingBulkUpdatePreviewResponseRejectsReasonsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkUpdatePreviewResponseRejectsReasons {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'reason': json['reason'],
    'count': json['count'],
  };
}

export function CreateListingBulkUpdatePreviewResponseRejectsReasonsToJSON(value?: CreateListingBulkUpdatePreviewResponseRejectsReasons | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'reason': value.reason,
    'count': value.count,
  };
}

