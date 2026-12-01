import { exists, mapValues } from '../../runtime.ts';
import {
  GetInventoryLabelStatResponseLabels,
  GetInventoryLabelStatResponseLabelsFromJSON,
  GetInventoryLabelStatResponseLabelsFromJSONTyped,
  GetInventoryLabelStatResponseLabelsToJSON,
} from './GetInventoryLabelStatResponseLabels.ts';

export interface GetInventoryLabelStatResponse {
  labels: Array<GetInventoryLabelStatResponseLabels>;
}

export function GetInventoryLabelStatResponseFromJSON(json: any): GetInventoryLabelStatResponse {
  return GetInventoryLabelStatResponseFromJSONTyped(json, false);
}

export function GetInventoryLabelStatResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryLabelStatResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'labels': ((json['labels'] as Array<any>).map(GetInventoryLabelStatResponseLabelsFromJSON)),
  };
}

export function GetInventoryLabelStatResponseToJSON(value?: GetInventoryLabelStatResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'labels': ((value.labels as Array<any>).map(GetInventoryLabelStatResponseLabelsToJSON)),
  };
}

