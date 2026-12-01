import { exists, mapValues } from '../../runtime.ts';
export interface GetInventoryLabelStatResponseLabels {
  label: string;
  itemCount: number;
  color?: string | null;
}

export function GetInventoryLabelStatResponseLabelsFromJSON(json: any): GetInventoryLabelStatResponseLabels {
  return GetInventoryLabelStatResponseLabelsFromJSONTyped(json, false);
}

export function GetInventoryLabelStatResponseLabelsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryLabelStatResponseLabels {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'itemCount': json['itemCount'],
    'color': !exists(json, 'color') ? undefined : json['color'],
  };
}

export function GetInventoryLabelStatResponseLabelsToJSON(value?: GetInventoryLabelStatResponseLabels | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'itemCount': value.itemCount,
    'color': value.color,
  };
}

