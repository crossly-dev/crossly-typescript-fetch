import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldManageOverviewResponseDataStallsNext {
  id: string;
  street: string;
  startsAt: string;
  endsAt: string;
}

export function GetWorldManageOverviewResponseDataStallsNextFromJSON(json: any): GetWorldManageOverviewResponseDataStallsNext {
  return GetWorldManageOverviewResponseDataStallsNextFromJSONTyped(json, false);
}

export function GetWorldManageOverviewResponseDataStallsNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseDataStallsNext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'street': json['street'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
  };
}

export function GetWorldManageOverviewResponseDataStallsNextToJSON(value?: GetWorldManageOverviewResponseDataStallsNext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'street': value.street,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
  };
}

