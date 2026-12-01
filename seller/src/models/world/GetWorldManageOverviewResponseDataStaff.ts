import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldManageOverviewResponseDataStaffNextShift,
  GetWorldManageOverviewResponseDataStaffNextShiftFromJSON,
  GetWorldManageOverviewResponseDataStaffNextShiftFromJSONTyped,
  GetWorldManageOverviewResponseDataStaffNextShiftToJSON,
} from './GetWorldManageOverviewResponseDataStaffNextShift.ts';

export interface GetWorldManageOverviewResponseDataStaff {
  wagesEnabled: boolean;
  members: number;
  pendingInvites: number;
  wagesWeeklyCents: number;
  shiftsUpcoming: number;
  shiftsOpen: number;
  onShiftNow: number;
  nextShift?: GetWorldManageOverviewResponseDataStaffNextShift | null;
}

export function GetWorldManageOverviewResponseDataStaffFromJSON(json: any): GetWorldManageOverviewResponseDataStaff {
  return GetWorldManageOverviewResponseDataStaffFromJSONTyped(json, false);
}

export function GetWorldManageOverviewResponseDataStaffFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldManageOverviewResponseDataStaff {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'wagesEnabled': json['wagesEnabled'],
    'members': json['members'],
    'pendingInvites': json['pendingInvites'],
    'wagesWeeklyCents': json['wagesWeeklyCents'],
    'shiftsUpcoming': json['shiftsUpcoming'],
    'shiftsOpen': json['shiftsOpen'],
    'onShiftNow': json['onShiftNow'],
    'nextShift': !exists(json, 'nextShift') ? undefined : GetWorldManageOverviewResponseDataStaffNextShiftFromJSON(json['nextShift']),
  };
}

export function GetWorldManageOverviewResponseDataStaffToJSON(value?: GetWorldManageOverviewResponseDataStaff | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'wagesEnabled': value.wagesEnabled,
    'members': value.members,
    'pendingInvites': value.pendingInvites,
    'wagesWeeklyCents': value.wagesWeeklyCents,
    'shiftsUpcoming': value.shiftsUpcoming,
    'shiftsOpen': value.shiftsOpen,
    'onShiftNow': value.onShiftNow,
    'nextShift': GetWorldManageOverviewResponseDataStaffNextShiftToJSON(value.nextShift),
  };
}

