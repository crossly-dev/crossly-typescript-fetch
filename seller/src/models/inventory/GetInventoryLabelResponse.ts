import { exists, mapValues } from '../../runtime.ts';
export interface GetInventoryLabelResponse {
  labels: Array<string>;
}

export function GetInventoryLabelResponseFromJSON(json: any): GetInventoryLabelResponse {
  return GetInventoryLabelResponseFromJSONTyped(json, false);
}

export function GetInventoryLabelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryLabelResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'labels': json['labels'],
  };
}

export function GetInventoryLabelResponseToJSON(value?: GetInventoryLabelResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'labels': value.labels,
  };
}

