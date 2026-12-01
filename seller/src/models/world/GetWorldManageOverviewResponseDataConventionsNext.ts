import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldManageOverviewResponseDataConventionsNext {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string;
  status: string;
  role: GetWorldManageOverviewResponseDataConventionsNextRoleEnum;
  publicSlug?: string | null;
}

export enum GetWorldManageOverviewResponseDataConventionsNextRoleEnum {
  Host = 'host',
  Accepted = 'accepted',
  Declined = 'declined',
  Applied = 'applied',
  Withdrawn = 'withdrawn',
  Invited = 'invited'
}

export function GetWorldManageOverviewResponseDataConventionsNextFromJSON(json: any): GetWorldManageOverviewResponseDataConventionsNext {
  return GetWorldManageOverviewResponseDataConventionsNextFromJSONTyped(json, false);
}

export function GetWorldManageOverviewResponseDataConventionsNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseDataConventionsNext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'status': json['status'],
    'role': json['role'],
    'publicSlug': !exists(json, 'publicSlug') ? undefined : json['publicSlug'],
  };
}

export function GetWorldManageOverviewResponseDataConventionsNextToJSON(value?: GetWorldManageOverviewResponseDataConventionsNext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'status': value.status,
    'role': value.role,
    'publicSlug': value.publicSlug,
  };
}

