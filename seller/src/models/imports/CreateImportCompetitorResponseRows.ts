import { exists, mapValues } from '../../runtime.ts';
export interface CreateImportCompetitorResponseRows {
  line: number;
  state: CreateImportCompetitorResponseRowsStateEnum;
  title?: string | null;
  sku?: string | null;
  /**
   * The price cell as the file wrote it.
   */
  price?: string | null;
  links: Array<{ [key: string]: any; }>;
  message?: string | null;
  /**
   * The item written (after a commit) or matched (a merge, an already-in row).
   */
  itemId?: string | null;
  /**
   * The draft listing created, or the listing the row is already in.
   */
  listingId?: string | null;
}

export enum CreateImportCompetitorResponseRowsStateEnum {
  Problem = 'problem',
  WillCreate = 'will_create',
  WillMerge = 'will_merge',
  AlreadyIn = 'already_in',
  OverLimit = 'over_limit'
}

export function CreateImportCompetitorResponseRowsFromJSON(json: any): CreateImportCompetitorResponseRows {
  return CreateImportCompetitorResponseRowsFromJSONTyped(json, false);
}

export function CreateImportCompetitorResponseRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateImportCompetitorResponseRows {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'line': json['line'],
    'state': json['state'],
    'title': !exists(json, 'title') ? undefined : json['title'],
    'sku': !exists(json, 'sku') ? undefined : json['sku'],
    'price': !exists(json, 'price') ? undefined : json['price'],
    'links': json['links'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'itemId': !exists(json, 'itemId') ? undefined : json['itemId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
  };
}

export function CreateImportCompetitorResponseRowsToJSON(value?: CreateImportCompetitorResponseRows | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'line': value.line,
    'state': value.state,
    'title': value.title,
    'sku': value.sku,
    'price': value.price,
    'links': value.links,
    'message': value.message,
    'itemId': value.itemId,
    'listingId': value.listingId,
  };
}

