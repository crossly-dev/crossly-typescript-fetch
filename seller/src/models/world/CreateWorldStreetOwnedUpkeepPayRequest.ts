import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldStreetOwnedUpkeepPayRequest {
  weeks: number;
  rail?: CreateWorldStreetOwnedUpkeepPayRequestRailEnum;
}

export enum CreateWorldStreetOwnedUpkeepPayRequestRailEnum {
  Cash = 'cash',
  Cbx = 'cbx'
}

export function CreateWorldStreetOwnedUpkeepPayRequestFromJSON(json: any): CreateWorldStreetOwnedUpkeepPayRequest {
  return CreateWorldStreetOwnedUpkeepPayRequestFromJSONTyped(json, false);
}

export function CreateWorldStreetOwnedUpkeepPayRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldStreetOwnedUpkeepPayRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'weeks': json['weeks'],
    'rail': !exists(json, 'rail') ? undefined : json['rail'],
  };
}

export function CreateWorldStreetOwnedUpkeepPayRequestToJSON(value?: CreateWorldStreetOwnedUpkeepPayRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'weeks': value.weeks,
    'rail': value.rail,
  };
}

