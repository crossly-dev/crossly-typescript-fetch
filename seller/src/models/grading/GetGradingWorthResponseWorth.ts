import { exists, mapValues } from '../../runtime.ts';
import {
  GetGradingWorthResponseWorthGraders,
  GetGradingWorthResponseWorthGradersFromJSON,
  GetGradingWorthResponseWorthGradersFromJSONTyped,
  GetGradingWorthResponseWorthGradersToJSON,
} from './GetGradingWorthResponseWorthGraders.ts';

export interface GetGradingWorthResponseWorth {
  inventoryItemId: string;
  title: string;
  /**
   * No catalog match = no market values; the seller still sees costs.
   */
  matched: boolean;
  graders: Array<GetGradingWorthResponseWorthGraders>;
}

export function GetGradingWorthResponseWorthFromJSON(json: any): GetGradingWorthResponseWorth {
  return GetGradingWorthResponseWorthFromJSONTyped(json, false);
}

export function GetGradingWorthResponseWorthFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGradingWorthResponseWorth {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'inventoryItemId': json['inventoryItemId'],
    'title': json['title'],
    'matched': json['matched'],
    'graders': ((json['graders'] as Array<any>).map(GetGradingWorthResponseWorthGradersFromJSON)),
  };
}

export function GetGradingWorthResponseWorthToJSON(value?: GetGradingWorthResponseWorth | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'inventoryItemId': value.inventoryItemId,
    'title': value.title,
    'matched': value.matched,
    'graders': ((value.graders as Array<any>).map(GetGradingWorthResponseWorthGradersToJSON)),
  };
}

