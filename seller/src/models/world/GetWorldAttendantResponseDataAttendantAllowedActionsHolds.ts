import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAttendantResponseDataAttendantAllowedActionsHolds {
  enabled: boolean;
  minutes: number;
}

export function GetWorldAttendantResponseDataAttendantAllowedActionsHoldsFromJSON(json: any): GetWorldAttendantResponseDataAttendantAllowedActionsHolds {
  return GetWorldAttendantResponseDataAttendantAllowedActionsHoldsFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseDataAttendantAllowedActionsHoldsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantAllowedActionsHolds {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'minutes': json['minutes'],
  };
}

export function GetWorldAttendantResponseDataAttendantAllowedActionsHoldsToJSON(value?: GetWorldAttendantResponseDataAttendantAllowedActionsHolds | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'minutes': value.minutes,
  };
}

