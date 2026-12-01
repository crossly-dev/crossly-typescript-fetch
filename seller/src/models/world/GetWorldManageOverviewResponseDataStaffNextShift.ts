import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldManageOverviewResponseDataStaffNextShift {
  id: string;
  title: string;
  startsAt: string;
  endsAt: string;
  status: string;
  worker?: string | null;
}

export function GetWorldManageOverviewResponseDataStaffNextShiftFromJSON(json: any): GetWorldManageOverviewResponseDataStaffNextShift {
  return GetWorldManageOverviewResponseDataStaffNextShiftFromJSONTyped(json, false);
}

export function GetWorldManageOverviewResponseDataStaffNextShiftFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseDataStaffNextShift {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'status': json['status'],
    'worker': !exists(json, 'worker') ? undefined : json['worker'],
  };
}

export function GetWorldManageOverviewResponseDataStaffNextShiftToJSON(value?: GetWorldManageOverviewResponseDataStaffNextShift | null): any {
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
    'worker': value.worker,
  };
}

