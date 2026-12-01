export enum UpdateConnectionEmailImapRequestWatchedPlatformsItem {
  Ebay = 'ebay',
  Poshmark = 'poshmark',
  Mercari = 'mercari',
  Depop = 'depop',
  Grailed = 'grailed',
  Vinted = 'vinted',
  Etsy = 'etsy',
  Facebook = 'facebook',
  Whatnot = 'whatnot',
  Offerup = 'offerup',
  Vestiaire = 'vestiaire',
  Stockx = 'stockx',
  Reverb = 'reverb',
  Tcgplayer = 'tcgplayer',
  Bonanza = 'bonanza',
  Shopify = 'shopify'
}

export function UpdateConnectionEmailImapRequestWatchedPlatformsItemFromJSON(json: any): UpdateConnectionEmailImapRequestWatchedPlatformsItem {
  return UpdateConnectionEmailImapRequestWatchedPlatformsItemFromJSONTyped(json, false);
}

export function UpdateConnectionEmailImapRequestWatchedPlatformsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateConnectionEmailImapRequestWatchedPlatformsItem {
  return json as UpdateConnectionEmailImapRequestWatchedPlatformsItem;
}

export function UpdateConnectionEmailImapRequestWatchedPlatformsItemToJSON(value?: UpdateConnectionEmailImapRequestWatchedPlatformsItem | null): any {
  return value as any;
}

