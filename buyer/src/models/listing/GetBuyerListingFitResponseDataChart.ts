import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerListingFitResponseDataChartRows,
  GetBuyerListingFitResponseDataChartRowsFromJSON,
  GetBuyerListingFitResponseDataChartRowsFromJSONTyped,
  GetBuyerListingFitResponseDataChartRowsToJSON,
} from './GetBuyerListingFitResponseDataChartRows.ts';

export interface GetBuyerListingFitResponseDataChart {
  kind: string;
  kindLabel: string;
  rows: Array<GetBuyerListingFitResponseDataChartRows>;
}

export function GetBuyerListingFitResponseDataChartFromJSON(json: any): GetBuyerListingFitResponseDataChart {
  return GetBuyerListingFitResponseDataChartFromJSONTyped(json, false);
}

export function GetBuyerListingFitResponseDataChartFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingFitResponseDataChart {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'kindLabel': json['kindLabel'],
    'rows': ((json['rows'] as Array<any>).map(GetBuyerListingFitResponseDataChartRowsFromJSON)),
  };
}

export function GetBuyerListingFitResponseDataChartToJSON(value?: GetBuyerListingFitResponseDataChart | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'kindLabel': value.kindLabel,
    'rows': ((value.rows as Array<any>).map(GetBuyerListingFitResponseDataChartRowsToJSON)),
  };
}

