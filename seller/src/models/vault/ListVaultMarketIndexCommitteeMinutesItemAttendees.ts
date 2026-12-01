import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketIndexCommitteeMinutesItemAttendees {
  userId?: string | null;
  name: string;
  role: string;
  independent: boolean;
}

export function ListVaultMarketIndexCommitteeMinutesItemAttendeesFromJSON(json: any): ListVaultMarketIndexCommitteeMinutesItemAttendees {
  return ListVaultMarketIndexCommitteeMinutesItemAttendeesFromJSONTyped(json, false);
}

export function ListVaultMarketIndexCommitteeMinutesItemAttendeesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketIndexCommitteeMinutesItemAttendees {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': !exists(json, 'userId') ? undefined : json['userId'],
    'name': json['name'],
    'role': json['role'],
    'independent': json['independent'],
  };
}

export function ListVaultMarketIndexCommitteeMinutesItemAttendeesToJSON(value?: ListVaultMarketIndexCommitteeMinutesItemAttendees | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'name': value.name,
    'role': value.role,
    'independent': value.independent,
  };
}

