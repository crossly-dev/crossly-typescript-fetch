import { exists, mapValues } from '../../runtime.ts';
export interface GetInventoryValueHistoryResponseDataPoints {
  id: string;
  createdAt: Date;
  userId: string;
  snapshotDate: string;
  itemCount: number;
  unitCount: number;
  costCents: number;
  retailCents: number;
  marketCents?: number | null;
  stuckCostCents: number;
  over90CostCents?: number | null;
  costKnownItems?: number | null;
  reconstructed: boolean;
}

export function GetInventoryValueHistoryResponseDataPointsFromJSON(json: any): GetInventoryValueHistoryResponseDataPoints {
  return GetInventoryValueHistoryResponseDataPointsFromJSONTyped(json, false);
}

export function GetInventoryValueHistoryResponseDataPointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryValueHistoryResponseDataPoints {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'snapshotDate': json['snapshotDate'],
    'itemCount': json['itemCount'],
    'unitCount': json['unitCount'],
    'costCents': json['costCents'],
    'retailCents': json['retailCents'],
    'marketCents': !exists(json, 'marketCents') ? undefined : json['marketCents'],
    'stuckCostCents': json['stuckCostCents'],
    'over90CostCents': !exists(json, 'over90CostCents') ? undefined : json['over90CostCents'],
    'costKnownItems': !exists(json, 'costKnownItems') ? undefined : json['costKnownItems'],
    'reconstructed': json['reconstructed'],
  };
}

export function GetInventoryValueHistoryResponseDataPointsToJSON(value?: GetInventoryValueHistoryResponseDataPoints | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'snapshotDate': value.snapshotDate,
    'itemCount': value.itemCount,
    'unitCount': value.unitCount,
    'costCents': value.costCents,
    'retailCents': value.retailCents,
    'marketCents': value.marketCents,
    'stuckCostCents': value.stuckCostCents,
    'over90CostCents': value.over90CostCents,
    'costKnownItems': value.costKnownItems,
    'reconstructed': value.reconstructed,
  };
}

