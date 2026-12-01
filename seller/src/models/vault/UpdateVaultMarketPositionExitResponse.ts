import { exists, mapValues } from '../../runtime.ts';
export interface UpdateVaultMarketPositionExitResponse {
  id?: string;
  kind?: string;
  status?: string;
  bookKey?: string;
  entryOrderId?: string | null;
  orderAId?: string | null;
  orderBId?: string | null;
  positionId?: string | null;
  takeProfitCents?: any | null;
  stopLossCents?: any | null;
  trailBps?: number | null;
  trailCents?: number | null;
  watermarkCents?: number | null;
  fired?: string | null;
  reason?: string | null;
  armedAt?: string | null;
  doneAt?: string | null;
  createdAt?: string;
}

export function UpdateVaultMarketPositionExitResponseFromJSON(json: any): UpdateVaultMarketPositionExitResponse {
  return UpdateVaultMarketPositionExitResponseFromJSONTyped(json, false);
}

export function UpdateVaultMarketPositionExitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketPositionExitResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': !exists(json, 'id') ? undefined : json['id'],
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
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
    'createdAt': !exists(json, 'createdAt') ? undefined : json['createdAt'],
  };
}

export function UpdateVaultMarketPositionExitResponseToJSON(value?: UpdateVaultMarketPositionExitResponse | null): any {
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

