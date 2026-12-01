import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialPropertyDeedLeaseResponseData {
  id: string;
  createdAt: Date;
  status: string;
  ownerUserId: string;
  endedAt?: Date | null;
  rail?: string | null;
  plotId: string;
  paidThrough?: Date | null;
  deedId: string;
  tenantUserId?: string | null;
  tenantSceneId?: string | null;
  rentWeeklyCents: number;
  termsFrozenAt?: Date | null;
  endReason?: string | null;
  autopay: boolean;
}

export function CreateSpatialPropertyDeedLeaseResponseDataFromJSON(json: any): CreateSpatialPropertyDeedLeaseResponseData {
  return CreateSpatialPropertyDeedLeaseResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialPropertyDeedLeaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialPropertyDeedLeaseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'status': json['status'],
    'ownerUserId': json['ownerUserId'],
    'endedAt': !exists(json, 'endedAt') ? undefined : (json['endedAt'] === null ? null : new Date(json['endedAt'])),
    'rail': !exists(json, 'rail') ? undefined : json['rail'],
    'plotId': json['plotId'],
    'paidThrough': !exists(json, 'paidThrough') ? undefined : (json['paidThrough'] === null ? null : new Date(json['paidThrough'])),
    'deedId': json['deedId'],
    'tenantUserId': !exists(json, 'tenantUserId') ? undefined : json['tenantUserId'],
    'tenantSceneId': !exists(json, 'tenantSceneId') ? undefined : json['tenantSceneId'],
    'rentWeeklyCents': json['rentWeeklyCents'],
    'termsFrozenAt': !exists(json, 'termsFrozenAt') ? undefined : (json['termsFrozenAt'] === null ? null : new Date(json['termsFrozenAt'])),
    'endReason': !exists(json, 'endReason') ? undefined : json['endReason'],
    'autopay': json['autopay'],
  };
}

export function CreateSpatialPropertyDeedLeaseResponseDataToJSON(value?: CreateSpatialPropertyDeedLeaseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'status': value.status,
    'ownerUserId': value.ownerUserId,
    'endedAt': value.endedAt === undefined ? undefined : (value.endedAt === null ? null : value.endedAt.toISOString()),
    'rail': value.rail,
    'plotId': value.plotId,
    'paidThrough': value.paidThrough === undefined ? undefined : (value.paidThrough === null ? null : value.paidThrough.toISOString()),
    'deedId': value.deedId,
    'tenantUserId': value.tenantUserId,
    'tenantSceneId': value.tenantSceneId,
    'rentWeeklyCents': value.rentWeeklyCents,
    'termsFrozenAt': value.termsFrozenAt === undefined ? undefined : (value.termsFrozenAt === null ? null : value.termsFrozenAt.toISOString()),
    'endReason': value.endReason,
    'autopay': value.autopay,
  };
}

