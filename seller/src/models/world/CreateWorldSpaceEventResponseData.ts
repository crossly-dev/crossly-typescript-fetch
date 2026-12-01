import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldSpaceEventResponseData {
  id: string;
  createdAt: Date;
  kind: string;
  title: string;
  endsAt: Date;
  cancelledAt?: Date | null;
  startsAt: Date;
  createdBy?: string | null;
  about?: string | null;
  spaceId: string;
  remindedAt?: Date | null;
  clubOnly: boolean;
}

export function CreateWorldSpaceEventResponseDataFromJSON(json: any): CreateWorldSpaceEventResponseData {
  return CreateWorldSpaceEventResponseDataFromJSONTyped(json, false);
}

export function CreateWorldSpaceEventResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceEventResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'kind': json['kind'],
    'title': json['title'],
    'endsAt': (new Date(json['endsAt'])),
    'cancelledAt': !exists(json, 'cancelledAt') ? undefined : (json['cancelledAt'] === null ? null : new Date(json['cancelledAt'])),
    'startsAt': (new Date(json['startsAt'])),
    'createdBy': !exists(json, 'createdBy') ? undefined : json['createdBy'],
    'about': !exists(json, 'about') ? undefined : json['about'],
    'spaceId': json['spaceId'],
    'remindedAt': !exists(json, 'remindedAt') ? undefined : (json['remindedAt'] === null ? null : new Date(json['remindedAt'])),
    'clubOnly': json['clubOnly'],
  };
}

export function CreateWorldSpaceEventResponseDataToJSON(value?: CreateWorldSpaceEventResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'kind': value.kind,
    'title': value.title,
    'endsAt': (value.endsAt.toISOString()),
    'cancelledAt': value.cancelledAt === undefined ? undefined : (value.cancelledAt === null ? null : value.cancelledAt.toISOString()),
    'startsAt': (value.startsAt.toISOString()),
    'createdBy': value.createdBy,
    'about': value.about,
    'spaceId': value.spaceId,
    'remindedAt': value.remindedAt === undefined ? undefined : (value.remindedAt === null ? null : value.remindedAt.toISOString()),
    'clubOnly': value.clubOnly,
  };
}

