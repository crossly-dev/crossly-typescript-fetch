import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingBulkAutomationResponseDataSkippedWhy {
  reason: string;
  count: number;
}

export function CreateListingBulkAutomationResponseDataSkippedWhyFromJSON(json: any): CreateListingBulkAutomationResponseDataSkippedWhy {
  return CreateListingBulkAutomationResponseDataSkippedWhyFromJSONTyped(json, false);
}

export function CreateListingBulkAutomationResponseDataSkippedWhyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingBulkAutomationResponseDataSkippedWhy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reason': json['reason'],
    'count': json['count'],
  };
}

export function CreateListingBulkAutomationResponseDataSkippedWhyToJSON(value?: CreateListingBulkAutomationResponseDataSkippedWhy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reason': value.reason,
    'count': value.count,
  };
}

