import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticProgramResponseDataDimensionOptions,
  GetAnalyticProgramResponseDataDimensionOptionsFromJSON,
  GetAnalyticProgramResponseDataDimensionOptionsFromJSONTyped,
  GetAnalyticProgramResponseDataDimensionOptionsToJSON,
} from '../analytic/GetAnalyticProgramResponseDataDimensionOptions.ts';
import {
  GetWholesaleCategoryResponseDataItems,
  GetWholesaleCategoryResponseDataItemsFromJSON,
  GetWholesaleCategoryResponseDataItemsFromJSONTyped,
  GetWholesaleCategoryResponseDataItemsToJSON,
} from './GetWholesaleCategoryResponseDataItems.ts';

export interface GetWholesaleCategoryResponseData {
  groups: Array<GetAnalyticProgramResponseDataDimensionOptions>;
  items: Array<GetWholesaleCategoryResponseDataItems>;
}

export function GetWholesaleCategoryResponseDataFromJSON(json: any): GetWholesaleCategoryResponseData {
  return GetWholesaleCategoryResponseDataFromJSONTyped(json, false);
}

export function GetWholesaleCategoryResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWholesaleCategoryResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'groups': ((json['groups'] as Array<any>).map(GetAnalyticProgramResponseDataDimensionOptionsFromJSON)),
    'items': ((json['items'] as Array<any>).map(GetWholesaleCategoryResponseDataItemsFromJSON)),
  };
}

export function GetWholesaleCategoryResponseDataToJSON(value?: GetWholesaleCategoryResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'groups': ((value.groups as Array<any>).map(GetAnalyticProgramResponseDataDimensionOptionsToJSON)),
    'items': ((value.items as Array<any>).map(GetWholesaleCategoryResponseDataItemsToJSON)),
  };
}

