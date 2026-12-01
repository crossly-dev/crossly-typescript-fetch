import { exists, mapValues } from '../../runtime.ts';
/**
 * The next tier and how far off it is; null once every tier is unlocked.
 */
export interface GetWorldStreetFundResponseDataNext {
  key: GetWorldStreetFundResponseDataNextKeyEnum;
  label: string;
  needCents: number;
}

export enum GetWorldStreetFundResponseDataNextKeyEnum {
  Bunting = 'bunting',
  Lanterns = 'lanterns',
  PartyArch = 'party-arch',
  FestivalLights = 'festival-lights'
}

export function GetWorldStreetFundResponseDataNextFromJSON(json: any): GetWorldStreetFundResponseDataNext {
  return GetWorldStreetFundResponseDataNextFromJSONTyped(json, false);
}

export function GetWorldStreetFundResponseDataNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetFundResponseDataNext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'label': json['label'],
    'needCents': json['needCents'],
  };
}

export function GetWorldStreetFundResponseDataNextToJSON(value?: GetWorldStreetFundResponseDataNext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'label': value.label,
    'needCents': value.needCents,
  };
}

