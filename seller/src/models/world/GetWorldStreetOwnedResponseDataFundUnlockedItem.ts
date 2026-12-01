export enum GetWorldStreetOwnedResponseDataFundUnlockedItem {
  Bunting = 'bunting',
  Lanterns = 'lanterns',
  PartyArch = 'party-arch',
  FestivalLights = 'festival-lights'
}

export function GetWorldStreetOwnedResponseDataFundUnlockedItemFromJSON(json: any): GetWorldStreetOwnedResponseDataFundUnlockedItem {
  return GetWorldStreetOwnedResponseDataFundUnlockedItemFromJSONTyped(json, false);
}

export function GetWorldStreetOwnedResponseDataFundUnlockedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetOwnedResponseDataFundUnlockedItem {
  return json as GetWorldStreetOwnedResponseDataFundUnlockedItem;
}

export function GetWorldStreetOwnedResponseDataFundUnlockedItemToJSON(value?: GetWorldStreetOwnedResponseDataFundUnlockedItem | null): any {
  return value as any;
}

