import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxCannedResponseResponseCannedResponse {
  id: string;
  name: string;
  createdAt: Date;
  userId: string;
  sortOrder: number;
  title?: string | null;
  body: string;
  surface: string;
}

export function CreateInboxCannedResponseResponseCannedResponseFromJSON(json: any): CreateInboxCannedResponseResponseCannedResponse {
  return CreateInboxCannedResponseResponseCannedResponseFromJSONTyped(json, false);
}

export function CreateInboxCannedResponseResponseCannedResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxCannedResponseResponseCannedResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'sortOrder': json['sortOrder'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'body': json['body'],
    'surface': json['surface'],
  };
}

export function CreateInboxCannedResponseResponseCannedResponseToJSON(value?: CreateInboxCannedResponseResponseCannedResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'sortOrder': value.sortOrder,
    'title': value.title,
    'body': value.body,
    'surface': value.surface,
  };
}

