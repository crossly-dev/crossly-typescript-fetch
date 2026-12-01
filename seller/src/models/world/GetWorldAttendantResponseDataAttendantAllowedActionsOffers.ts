import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldAttendantResponseDataAttendantAllowedActionsOffers {
  enabled: boolean;
  maxDiscountBps: number;
}

export function GetWorldAttendantResponseDataAttendantAllowedActionsOffersFromJSON(json: any): GetWorldAttendantResponseDataAttendantAllowedActionsOffers {
  return GetWorldAttendantResponseDataAttendantAllowedActionsOffersFromJSONTyped(json, false);
}

export function GetWorldAttendantResponseDataAttendantAllowedActionsOffersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAttendantResponseDataAttendantAllowedActionsOffers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'enabled': json['enabled'],
    'maxDiscountBps': json['maxDiscountBps'],
  };
}

export function GetWorldAttendantResponseDataAttendantAllowedActionsOffersToJSON(value?: GetWorldAttendantResponseDataAttendantAllowedActionsOffers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'enabled': value.enabled,
    'maxDiscountBps': value.maxDiscountBps,
  };
}

