import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldStreetOwnedResponseDataThemes {
  id: GetWorldStreetOwnedResponseDataThemesIdEnum;
  label: string;
  /**
   * One line: what a visitor expects on a street with this theme.
   */
  meaning: string;
}

export enum GetWorldStreetOwnedResponseDataThemesIdEnum {
  SneakerRow = 'sneaker-row',
  CardDistrict = 'card-district',
  VintageAlley = 'vintage-alley',
  VinylLane = 'vinyl-lane'
}

export function GetWorldStreetOwnedResponseDataThemesFromJSON(json: any): GetWorldStreetOwnedResponseDataThemes {
  return GetWorldStreetOwnedResponseDataThemesFromJSONTyped(json, false);
}

export function GetWorldStreetOwnedResponseDataThemesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetOwnedResponseDataThemes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'label': json['label'],
    'meaning': json['meaning'],
  };
}

export function GetWorldStreetOwnedResponseDataThemesToJSON(value?: GetWorldStreetOwnedResponseDataThemes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'label': value.label,
    'meaning': value.meaning,
  };
}

