import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerListingFitResponseDataChartRows {
  key: string;
  label: string;
  inches: number;
}

export function GetBuyerListingFitResponseDataChartRowsFromJSON(json: any): GetBuyerListingFitResponseDataChartRows {
  return GetBuyerListingFitResponseDataChartRowsFromJSONTyped(json, false);
}

export function GetBuyerListingFitResponseDataChartRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingFitResponseDataChartRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'inches': json['inches'],
  };
}

export function GetBuyerListingFitResponseDataChartRowsToJSON(value?: GetBuyerListingFitResponseDataChartRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'inches': value.inches,
  };
}

