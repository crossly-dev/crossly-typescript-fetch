import { exists, mapValues } from '../../runtime.ts';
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'kind': json['kind'],
    'status': json['status'],
    'bookKey': json['bookKey'],
    'entryOrderId': !exists(json, 'entryOrderId') ? undefined : json['entryOrderId'],
    'orderAId': !exists(json, 'orderAId') ? undefined : json['orderAId'],
    'orderBId': !exists(json, 'orderBId') ? undefined : json['orderBId'],
    'positionId': !exists(json, 'positionId') ? undefined : json['positionId'],
    'takeProfitCents': !exists(json, 'takeProfitCents') ? undefined : json['takeProfitCents'],
    'stopLossCents': !exists(json, 'stopLossCents') ? undefined : json['stopLossCents'],
    'trailBps': !exists(json, 'trailBps') ? undefined : json['trailBps'],
    'trailCents': !exists(json, 'trailCents') ? undefined : json['trailCents'],
    'watermarkCents': !exists(json, 'watermarkCents') ? undefined : json['watermarkCents'],
    'fired': !exists(json, 'fired') ? undefined : json['fired'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'armedAt': !exists(json, 'armedAt') ? undefined : json['armedAt'],
    'doneAt': !exists(json, 'doneAt') ? undefined : json['doneAt'],
    'createdAt': json['createdAt'],
  };
}

export function GetVaultMarketPositionExitResponseExitsToJSON(value?: GetVaultMarketPositionExitResponseExits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

