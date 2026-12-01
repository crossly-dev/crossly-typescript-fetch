import { exists, mapValues } from '../../runtime.ts';
export interface ListProfileStatsItemItems {
  label: string;
  share: number;
  value?: number | null;
}

export function ListProfileStatsItemItemsFromJSON(json: any): ListProfileStatsItemItems {
  return ListProfileStatsItemItemsFromJSONTyped(json, false);
}

export function ListProfileStatsItemItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItemItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'share': json['share'],
    'value': !exists(json, 'value') ? undefined : json['value'],
  };
}

export function ListProfileStatsItemItemsToJSON(value?: ListProfileStatsItemItems | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'share': value.share,
    'value': value.value,
  };
}

