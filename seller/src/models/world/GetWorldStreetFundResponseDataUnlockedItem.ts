export enum GetWorldStreetFundResponseDataUnlockedItem {
  Bunting = 'bunting',
  Lanterns = 'lanterns',
  PartyArch = 'party-arch',
  FestivalLights = 'festival-lights'
}

export function GetWorldStreetFundResponseDataUnlockedItemFromJSON(json: any): GetWorldStreetFundResponseDataUnlockedItem {
  return GetWorldStreetFundResponseDataUnlockedItemFromJSONTyped(json, false);
}

export function GetWorldStreetFundResponseDataUnlockedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStreetFundResponseDataUnlockedItem {
  return json as GetWorldStreetFundResponseDataUnlockedItem;
}

export function GetWorldStreetFundResponseDataUnlockedItemToJSON(value?: GetWorldStreetFundResponseDataUnlockedItem | null): any {
  return value as any;
}

