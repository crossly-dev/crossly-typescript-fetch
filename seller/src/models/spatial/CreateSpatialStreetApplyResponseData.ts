import { exists, mapValues } from '../../runtime.ts';
export interface CreateSpatialStreetApplyResponseData {
  id: string;
  createdAt: Date;
  userId: string;
  status: string;
  kind: string;
  decidedAt?: Date | null;
  sceneId: string;
  streetId: string;
}

export function CreateSpatialStreetApplyResponseDataFromJSON(json: any): CreateSpatialStreetApplyResponseData {
  return CreateSpatialStreetApplyResponseDataFromJSONTyped(json, false);
}

export function CreateSpatialStreetApplyResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialStreetApplyResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'status': json['status'],
    'kind': json['kind'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : (json['decidedAt'] === null ? null : new Date(json['decidedAt'])),
    'sceneId': json['sceneId'],
    'streetId': json['streetId'],
  };
}

export function CreateSpatialStreetApplyResponseDataToJSON(value?: CreateSpatialStreetApplyResponseData | null): any {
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
    'status': value.status,
    'kind': value.kind,
    'decidedAt': value.decidedAt === undefined ? undefined : (value.decidedAt === null ? null : value.decidedAt.toISOString()),
    'sceneId': value.sceneId,
    'streetId': value.streetId,
  };
}

