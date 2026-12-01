import { exists, mapValues } from '../../runtime.ts';
import {
  GetAnalyticInventoryResponseDataHealthStatsCoverage,
  GetAnalyticInventoryResponseDataHealthStatsCoverageFromJSON,
  GetAnalyticInventoryResponseDataHealthStatsCoverageFromJSONTyped,
  GetAnalyticInventoryResponseDataHealthStatsCoverageToJSON,
} from './GetAnalyticInventoryResponseDataHealthStatsCoverage.ts';

export interface GetAnalyticInventoryResponseDataHealth {
  detailsPendingSales: number;
  costMissingSoldUnits: number;
  estimatedFeeSales: number;
  nonUsdSales: number;
  statsCoverage: Array<GetAnalyticInventoryResponseDataHealthStatsCoverage>;
}

export function GetAnalyticInventoryResponseDataHealthFromJSON(json: any): GetAnalyticInventoryResponseDataHealth {
  return GetAnalyticInventoryResponseDataHealthFromJSONTyped(json, false);
}

export function GetAnalyticInventoryResponseDataHealthFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticInventoryResponseDataHealth {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'detailsPendingSales': json['detailsPendingSales'],
    'costMissingSoldUnits': json['costMissingSoldUnits'],
    'estimatedFeeSales': json['estimatedFeeSales'],
    'nonUsdSales': json['nonUsdSales'],
    'statsCoverage': ((json['statsCoverage'] as Array<any>).map(GetAnalyticInventoryResponseDataHealthStatsCoverageFromJSON)),
  };
}

export function GetAnalyticInventoryResponseDataHealthToJSON(value?: GetAnalyticInventoryResponseDataHealth | null): any {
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
  };
}

