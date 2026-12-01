import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldStreetOwnedResponseDataFundTiers {
  key: GetWorldStreetOwnedResponseDataFundTiersKeyEnum;
  /**
   * Property payments on the street over the window, in cents, that unlock it.
   */
  cents: number;
  label: string;
  what: string;
}

export enum GetWorldStreetOwnedResponseDataFundTiersKeyEnum {
  Bunting = 'bunting',
  Lanterns = 'lanterns',
  PartyArch = 'party-arch',
  FestivalLights = 'festival-lights'
}

export function GetWorldStreetOwnedResponseDataFundTiersFromJSON(json: any): GetWorldStreetOwnedResponseDataFundTiers {
  return GetWorldStreetOwnedResponseDataFundTiersFromJSONTyped(json, false);
}

export function GetWorldStreetOwnedResponseDataFundTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetOwnedResponseDataFundTiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'cents': json['cents'],
    'label': json['label'],
    'what': json['what'],
  };
}

export function GetWorldStreetOwnedResponseDataFundTiersToJSON(value?: GetWorldStreetOwnedResponseDataFundTiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'cents': value.cents,
    'label': value.label,
    'what': value.what,
  };
}

