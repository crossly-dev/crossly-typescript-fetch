import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticInventoryResponseDataHealthStatsCoverage,
  GetAnalyticInventoryResponseDataHealthStatsCoverageFromJSON,
  GetAnalyticInventoryResponseDataHealthStatsCoverageFromJSONTyped,
  GetAnalyticInventoryResponseDataHealthStatsCoverageToJSON,
} from '../analytic/GetAnalyticInventoryResponseDataHealthStatsCoverage.ts';

export interface GetBookResponseDataHealth {
  detailsPendingSales: number;
  costMissingSoldUnits: number;
  estimatedFeeSales: number;
  nonUsdSales: number;
  statsCoverage: Array<GetAnalyticInventoryResponseDataHealthStatsCoverage>;
  businessInfoMissing: boolean;
  taxProfileMissing: boolean;
}

export function GetBookResponseDataHealthFromJSON(json: any): GetBookResponseDataHealth {
  return GetBookResponseDataHealthFromJSONTyped(json, false);
}

export function GetBookResponseDataHealthFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataHealth {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'detailsPendingSales': json['detailsPendingSales'],
    'costMissingSoldUnits': json['costMissingSoldUnits'],
    'estimatedFeeSales': json['estimatedFeeSales'],
    'nonUsdSales': json['nonUsdSales'],
    'statsCoverage': ((json['statsCoverage'] as Array<any>).map(GetAnalyticInventoryResponseDataHealthStatsCoverageFromJSON)),
    'businessInfoMissing': json['businessInfoMissing'],
    'taxProfileMissing': json['taxProfileMissing'],
  };
}

export function GetBookResponseDataHealthToJSON(value?: GetBookResponseDataHealth | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'detailsPendingSales': value.detailsPendingSales,
    'costMissingSoldUnits': value.costMissingSoldUnits,
    'estimatedFeeSales': value.estimatedFeeSales,
    'nonUsdSales': value.nonUsdSales,
    'statsCoverage': ((value.statsCoverage as Array<any>).map(GetAnalyticInventoryResponseDataHealthStatsCoverageToJSON)),
    'businessInfoMissing': value.businessInfoMissing,
    'taxProfileMissing': value.taxProfileMissing,
  };
}

