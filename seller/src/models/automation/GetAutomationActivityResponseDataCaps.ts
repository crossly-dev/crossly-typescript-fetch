import { exists, mapValues } from '../../runtime.ts';
import {
  GetAutomationActivityResponseDataCapsItems,
  GetAutomationActivityResponseDataCapsItemsFromJSON,
  GetAutomationActivityResponseDataCapsItemsFromJSONTyped,
  GetAutomationActivityResponseDataCapsItemsToJSON,
} from './GetAutomationActivityResponseDataCapsItems.ts';

/**
 * Today's counters against the store's daily limits (Automation › Settings).
 */
export interface GetAutomationActivityResponseDataCaps {
  day: string;
  timezone: string;
  items: Array<GetAutomationActivityResponseDataCapsItems>;
}

export function GetAutomationActivityResponseDataCapsFromJSON(json: any): GetAutomationActivityResponseDataCaps {
  return GetAutomationActivityResponseDataCapsFromJSONTyped(json, false);
}

export function GetAutomationActivityResponseDataCapsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAutomationActivityResponseDataCaps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'timezone': json['timezone'],
    'items': ((json['items'] as Array<any>).map(GetAutomationActivityResponseDataCapsItemsFromJSON)),
  };
}

export function GetAutomationActivityResponseDataCapsToJSON(value?: GetAutomationActivityResponseDataCaps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'timezone': value.timezone,
    'items': ((value.items as Array<any>).map(GetAutomationActivityResponseDataCapsItemsToJSON)),
  };
}

