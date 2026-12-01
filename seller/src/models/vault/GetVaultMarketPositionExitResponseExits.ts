export interface GetVaultMarketPositionExitResponseExits {
	id: string;
	kind: string;
	status: string;
	bookKey: string;
	entryOrderId?: string | null;
	orderAId?: string | null;
	orderBId?: string | null;
	positionId?: string | null;
	takeProfitCents?: number | null;
	stopLossCents?: number | null;
	trailBps?: number | null;
	trailCents?: number | null;
	watermarkCents?: number | null;
	fired?: string | null;
	reason?: string | null;
	armedAt?: string | null;
	doneAt?: string | null;
	createdAt: string;
}
export function GetVaultMarketPositionExitResponseExitsFromJSON(json: any): GetVaultMarketPositionExitResponseExits {
	return GetVaultMarketPositionExitResponseExitsFromJSONTyped(json, false);
}
export function GetVaultMarketPositionExitResponseExitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPositionExitResponseExits {
	if (json == null) return json;
	return {
		'id': json['id'],
		'kind': json['kind'],
		'status': json['status'],
		'bookKey': json['bookKey'],
		'entryOrderId': json['entryOrderId'] ?? undefined,
		'orderAId': json['orderAId'] ?? undefined,
		'orderBId': json['orderBId'] ?? undefined,
		'positionId': json['positionId'] ?? undefined,
		'takeProfitCents': json['takeProfitCents'] ?? undefined,
		'stopLossCents': json['stopLossCents'] ?? undefined,
		'trailBps': json['trailBps'] ?? undefined,
		'trailCents': json['trailCents'] ?? undefined,
		'watermarkCents': json['watermarkCents'] ?? undefined,
		'fired': json['fired'] ?? undefined,
		'reason': json['reason'] ?? undefined,
		'armedAt': json['armedAt'] ?? undefined,
		'doneAt': json['doneAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetVaultMarketPositionExitResponseExitsToJSON(value?: GetVaultMarketPositionExitResponseExits | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'kind': value.kind,
		'status': value.status,
		'bookKey': value.bookKey,
		'entryOrderId': value.entryOrderId,
		'orderAId': value.orderAId,
		'orderBId': value.orderBId,
		'positionId': value.positionId,
		'takeProfitCents': value.takeProfitCents,
		'stopLossCents': value.stopLossCents,
		'trailBps': value.trailBps,
		'trailCents': value.trailCents,
		'watermarkCents': value.watermarkCents,
		'fired': value.fired,
		'reason': value.reason,
		'armedAt': value.armedAt,
		'doneAt': value.doneAt,
		'createdAt': value.createdAt,
	};
}
