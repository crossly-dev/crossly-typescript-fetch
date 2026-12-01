export enum GetStallQuoteResponseQuoteRailsItem {
  Card = 'card',
  Cbx = 'cbx',
  Bucks = 'bucks'
}

export function GetStallQuoteResponseQuoteRailsItemFromJSON(json: any): GetStallQuoteResponseQuoteRailsItem {
  return GetStallQuoteResponseQuoteRailsItemFromJSONTyped(json, false);
}

export function GetStallQuoteResponseQuoteRailsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStallQuoteResponseQuoteRailsItem {
  return json as GetStallQuoteResponseQuoteRailsItem;
}

export function GetStallQuoteResponseQuoteRailsItemToJSON(value?: GetStallQuoteResponseQuoteRailsItem | null): any {
  return value as any;
}

