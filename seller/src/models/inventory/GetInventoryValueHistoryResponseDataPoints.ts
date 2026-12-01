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
	if (json == null) return json;
	return {
		'id': json['id'],
		'createdAt': (new Date(json['createdAt'])),
		'userId': json['userId'],
		'snapshotDate': json['snapshotDate'],
		'itemCount': json['itemCount'],
		'unitCount': json['unitCount'],
		'costCents': json['costCents'],
		'retailCents': json['retailCents'],
		'marketCents': json['marketCents'] ?? undefined,
		'stuckCostCents': json['stuckCostCents'],
		'over90CostCents': json['over90CostCents'] ?? undefined,
		'costKnownItems': json['costKnownItems'] ?? undefined,
		'reconstructed': json['reconstructed'],
	};
}
export function GetInventoryValueHistoryResponseDataPointsToJSON(value?: GetInventoryValueHistoryResponseDataPoints | null): any {
	if (value == null) return value;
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
