export enum GetVaultMarketUnitStoryResponseBadgesItem {
  Graded = 'graded',
  Pledged = 'pledged',
  LentToHall = 'lent_to_hall',
  OnLoan = 'on_loan',
  TokenOut = 'token_out',
  ReceiptVerified = 'receipt_verified',
  LeftVault = 'left_vault'
}

export function GetVaultMarketUnitStoryResponseBadgesItemFromJSON(json: any): GetVaultMarketUnitStoryResponseBadgesItem {
  return GetVaultMarketUnitStoryResponseBadgesItemFromJSONTyped(json, false);
}

export function GetVaultMarketUnitStoryResponseBadgesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketUnitStoryResponseBadgesItem {
  return json as GetVaultMarketUnitStoryResponseBadgesItem;
}

export function GetVaultMarketUnitStoryResponseBadgesItemToJSON(value?: GetVaultMarketUnitStoryResponseBadgesItem | null): any {
  return value as any;
}

